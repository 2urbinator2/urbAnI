import { useState } from 'react';
import { 
  View, 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  TextInput
} from 'react-native';
import { initLlama, LlamaContext } from 'llama.rn';
import * as DocumentPicker from 'expo-document-picker';

type Mode = 'none' | 'local' | 'remote';

type Props = {
  mode: Mode;
  onRemote?: (url: string, model: string) => void;
  onModelLoaded?: (ctx: LlamaContext, name: string) => void; 
};

export function fetchOllamaGenerate(
  baseUrl: string,
  model: string,
  prompt: string,
) {
  return fetch(`${baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      think: false,
      options: {
        num_predict: 256,
        num_ctx: 2048,
      },
    }),
  });
}

export function ModelSelectorBar({ mode, onRemote, onModelLoaded }: Props) {

  const [modelName, setModelName] = useState<string | null>(null);
  const [remoteStatus, setRemoteStatus] = useState<'idle' | 'connected' | 'error'>('idle');

  // Testing
  const [ollamaUrlInput, setOllamaUrlInput] = useState('http://192.168.178.31:11434');
  const [selectedModel, setSelectedModel] = useState('qwen3.5:9b')


  const [showUrlInput, setShowUrlInput] = useState(false);

  async function handleRemotePress() {
    if (!showUrlInput) {
      setShowUrlInput(true);
      return;
    }
    await connectRemoteModel();
  }

  const resetAll = () => {
    setModelName(null);
    setRemoteStatus('idle');
  };

  async function loadModel() {
    resetAll();
    try {
      const picked = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
      const asset = picked.canceled ? null : picked.assets?.[0];
      if (!asset) return;

      const shortName = (asset.name ?? 'Modell').replace(/\.gguf$/i, '');
      const ctx = await initLlama({
        model: asset.uri.replace('file://', ''),
        n_ctx: 512,
        n_threads: 4,
        n_gpu_layers: 0,
      });

      setModelName(shortName);
      onModelLoaded?.(ctx, shortName);
    } catch (e) {
      console.error('Fehler:', e);
    }
  }

  async function connectRemoteModel() {
    resetAll();
    const targetUrl = ollamaUrlInput.trim().replace(/\/+$/, '');
    try {
      const res = await fetch(`${targetUrl}/api/tags`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      const firstModel = data?.models?.[0]?.name;
      if (firstModel) {
        setSelectedModel(firstModel);
      }
      setRemoteStatus('connected');
      setShowUrlInput(false);
      onRemote?.(targetUrl, firstModel);
    } catch {
      setRemoteStatus('error');
    }
  }

  const remoteLabel = { idle: 'Remote', connected: 'Verbunden', error: 'Fehler' }[remoteStatus];

  return (

    <View>
      <View style={styles.buttonRow}>
        {/* Model Handy */}
        <TouchableOpacity
          style={[styles.selectButton, mode === 'local' && styles.selectButtonActive]}
          onPress={loadModel}
        >
          <Text
            style={[styles.selectButtonText, mode === 'local' && styles.selectButtonTextActive]}
            numberOfLines={1}
          >
            {modelName ? `Modell: ${modelName}` : 'Modell wählen'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.selectButton,
            showUrlInput && mode !== 'remote' && styles.selectButtonActive,
            remoteStatus === 'connected' && styles.remoteConnected,
            remoteStatus === 'error' && styles.remoteError,
          ]}
          onPress={handleRemotePress}
        >
          <Text
            style={[
              styles.selectButtonText,
              (showUrlInput || remoteStatus !== 'idle') && styles.selectButtonTextActive,
            ]}
            numberOfLines={1}
          >
            {remoteLabel}
          </Text>
        </TouchableOpacity>
      </View>

      {showUrlInput && (
        <TextInput
          value={ollamaUrlInput}
          onChangeText={setOllamaUrlInput}
          placeholder="http://192.168.178.31:11434"
          placeholderTextColor="#777"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="done"
          onSubmitEditing={connectRemoteModel}
          style={[styles.urlInput, remoteStatus === 'error' && styles.urlInputError]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonRow: { flexDirection: 'row', gap: 8 },
  selectButton: {
    flex: 1,
    flexBasis: 0,
    backgroundColor: '#FFF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectButtonActive: { backgroundColor: '#FF8C00', borderColor: '#FF8C00' },
  selectButtonText: { color: '#111', fontSize: 13, fontWeight: '600' },
  selectButtonTextActive: { color: '#FFF' },
  remoteConnected: { backgroundColor: '#ea580c', borderColor: '#ea580c' },
  remoteError: { backgroundColor: '#dc2626', borderColor: '#dc2626' },
  urlInput: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 8,
    color: '#FFF',
  },
  urlInputError: {
    borderColor: '#dc2626',
  },
});
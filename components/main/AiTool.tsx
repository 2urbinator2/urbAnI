import { useEffect, useState, useRef } from 'react';
import {
  Keyboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { LlamaContext } from 'llama.rn';
import { ModelSelectorBar, fetchOllamaGenerate } from '../side/ModelSelectorBar';

type Message = { sender: 'user' | 'ai'; text: string };

export default function AiTool() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // Model Selektion 
  const [mode, setMode] = useState<'none' | 'local' | 'remote'>('none');
  const [llamaContext, setLlamaContext] = useState<LlamaContext | null>(null);
  const [ollamaModel, setOllamaModel] = useState('qwen3.5:9b');
  const [ollamaUrl, setOllamaUrl] = useState('http://192.168.178.31:11434');
  const isReady = mode === 'local' ? llamaContext !== null : mode === 'remote'? Boolean(ollamaUrl && ollamaModel): false;

  // Scrolling
  const scrollViewRef = useRef<ScrollView>(null);



  const handleSend = async () => {
    const prompt = input.trim();
    if (!prompt || !isReady || isGenerating) return;

    setInput('');
    setIsGenerating(true);
    setMessages((m) => [...m, { sender: 'user', text: prompt }, { sender: 'ai', text: '' }]);

    try {
      let reply = '';
      if (mode === 'remote') {

          const res = await fetchOllamaGenerate(ollamaUrl, ollamaModel, prompt);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          reply = data?.response ?? '';

      } else if (llamaContext) {
        const out = await llamaContext.completion({ prompt, n_predict: 256 }, (d) => {
          reply += d?.token ?? '';
          setMessages((m) =>
            m.map((x, i) => (i === m.length - 1 ? { ...x, text: reply } : x))
          );
        });
        reply = out?.text || reply;
      }

      setMessages((m) =>
        m.map((x, i) => (i === m.length - 1 ? { ...x, text: reply } : x))
      );
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates?.height ?? 0);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, { paddingBottom: keyboardHeight > 0 ? keyboardHeight + 8 : 12 }]}>
        <ScrollView 
          ref={scrollViewRef}
          style={styles.chatContainer}
          contentContainerStyle={styles.chatContentContainer}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((item, i) => (
            <View
              key={i}
              style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}
            >
              <Text style={styles.messageText}>{item.text}</Text>
            </View>
          ))}
          {isGenerating && <Text style={styles.generatingText}>Antwort wird generiert...</Text>}
        </ScrollView>

        <View style={[styles.inputContainer, { marginBottom: 4 }]}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder={isReady ? 'Nachricht eingeben...' : 'Bitte erst Modell auswählen...'}
            placeholderTextColor="#666"
            editable={isReady && !isGenerating}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendButton, (!isReady || isGenerating || !input.trim()) && { opacity: 0.4 }]}
            onPress={handleSend}
            disabled={!isReady || isGenerating || !input.trim()}
          >
            <Text style={[styles.sendButtonText, { color: '#000' }]}>↑</Text>
          </TouchableOpacity>
        </View>

        <ModelSelectorBar
          mode={mode}
          onRemote={(url, model) => {
            if (url) setOllamaUrl(url);
            if (model) setOllamaModel(model);
            setMode('remote');
          }}
          onModelLoaded={(ctx) => {
            setLlamaContext(ctx);
            setMode('local');
          }}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f11',
    width: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: '#0f0f11',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  chatContainer: {
    flex: 1,
    marginBottom: 10,
  },
  chatContentContainer: {
    paddingVertical: 12,
    flexGrow: 1,
    justifyContent: 'flex-end',
    width: '100%',
  },
  messageBubble: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '85%',
    backgroundColor: '#FFF',
  },
  userBubble: {
    alignSelf: 'flex-end',
  },
  aiBubble: {
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#1f2023',
    fontSize: 14,
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 8,
    gap: 6,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  input: {
    flex: 1,
    color: '#FFF',
    padding: 10,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#FFF',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sendButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  generatingText: {
    color: '#A8C7FA',
    fontSize: 14,
    fontStyle: 'italic',
  },
});
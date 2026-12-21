import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Imports aus dem Komponenten-Werkzeugkasten
import AiTool from '@/components/main/AiTool';
import QuizTool from '@/components/main/QuizTool';
import SideDrawer from '@/components/side/SideDrawer';

export default function HomeScreen() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [activeTool, setActiveTool] = useState('UrbanAI');

  return (
    <SafeAreaView style={styles.container}>
      {/* Header mit Menü-Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Ionicons name="menu-outline" size={32} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Hauptbereich: Zeigt das ausgewählte Werkzeug */}
      <View style={styles.content}>
        {activeTool === 'Quiz' && <QuizTool />}
        {activeTool === 'UrbanAI' && <AiTool />}
      </View>

      {/* Das ausgelagerte Menü */}
      <SideDrawer
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onSelectTool={(tool) => setActiveTool(tool)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'flex-start',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
});
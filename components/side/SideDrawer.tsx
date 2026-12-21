import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SideDrawerProps {
  visible: boolean;
  onClose: () => void;
  onSelectTool: (tool: string) => void;
}

export default function SideDrawer({ visible, onClose, onSelectTool }: SideDrawerProps) {
  if (!visible) return null;

  return (
    <View style={styles.drawerOverlay}>
      {/* Abdunklung rechts – Klick schließt das Menü */}
      <Pressable style={styles.backdrop} onPress={onClose} />

      {/* Menü-Inhalt von links */}
      <View style={styles.drawerContainer}>
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerTitle}>Menü</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close-outline" size={28} color="#ffffff" />
          </TouchableOpacity>
        </View>

  
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            onSelectTool('UrbanAI');
            onClose();
          }}
        >
          <Ionicons name="timer-outline" size={22} color="#ffffff" />
          <Text style={styles.menuItemText}>UrbanAI</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            onSelectTool('Quiz');
            onClose();
          }}
        >
          <Ionicons name="hardware-chip-outline" size={22} color="#ffffff" />
          <Text style={styles.menuItemText}>Lokales KI-Quiz</Text>
        </TouchableOpacity>


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  drawerContainer: {
    width: '75%',
    backgroundColor: '#1e1e1e',
    height: '100%',
    padding: 20,
    paddingTop: 50,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 15,
  },
  drawerTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    gap: 15,
  },
  menuItemText: {
    color: '#ffffff',
    fontSize: 18,
  },
});
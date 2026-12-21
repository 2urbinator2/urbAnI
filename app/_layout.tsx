import 'react-native-reanimated';
import { DarkTheme, DefaultTheme, ThemeProvider, Stack } from 'expo-router'; // <-- HIER: DarkTheme & DefaultTheme aus expo-router
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
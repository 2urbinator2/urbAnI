# urbAnI 

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![llama.cpp](https://img.shields.io/badge/llama.cpp-121212?style=for-the-badge&logo=cplusplus&logoColor=white)

Eine schlanke mobile KI-App auf Basis von Expo / React Native und TypeScript, die direkt mit einem lokalen llama.cpp-Server (llama-server) arbeitet. Im Fokus stehen ein aufgeräumtes Dark-Mode-UI, wenig Boilerplate und eine modulare Tool-Navigation rund um das AiTool. Insgesamt sollen User LLMs auf ihrem Smartphone ausführen können. Dazu wird weitere Forschung betrieben. 

<p align="center">
  <img src="./assets/images/README.png" alt="Beschreibung"  width="125" />
</p>


## Installation
Der Vorteil von react-native ist, dass die Anwendung sowohl auf android als auch auf ios Smartphones installiert werden kann.

### Projektinstallation
- Installation: `npx create-expo-app@name`

### Testing
1. Expo app runterladen.
2. `npx expo run:android`

```bash
adb devices 

adb logcat
```

### Android
1. Vorbereitung Handy: Einstellungen -> Über das Telefon -> Smartphone Nummer/Name -> 7-mal auf "Build-Nummer".
2. `npm install expo`
3. `npx expo run:android --variant release`


##  Mit Model auf dem Computer verbinden 
- Mit lokalem Model verbinden: 
  1. Ollama starten: `OLLAMA_HOST=0.0.0.0 ollama serve`


## Projektstruktur 
- app: Aufrufen der Seiten
- components: Komponenten der Anwendung
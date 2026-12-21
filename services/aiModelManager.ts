export class AIModelManager {
  async initialize(): Promise<boolean> {
    console.log('[AI Model Manager] KI ist deaktiviert. UI-Modus aktiv.');
    return true;
  }

  async ask(prompt: string, onToken: (token: string) => void): Promise<string> {
    // Einfache Dummy-Antwort für das UI
    const dummyResponse = `Taschenrechner-Eingabe empfangen: ${prompt}`;
    onToken(dummyResponse);
    return dummyResponse;
  }

  isReady(): boolean {
    return true;
  }

  async release(): Promise<void> {}
}

export const aiManager = new AIModelManager();
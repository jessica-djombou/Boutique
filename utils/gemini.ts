const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

export type ChatRole = 'user' | 'model';
export type ChatHistoryItem = { role: ChatRole; text: string };

const SYSTEM_PROMPT = `Tu es l'assistant support de "Shoppe", une application de shopping en ligne (vêtements, chaussures, accessoires, beauté).
Règles :
- Réponds toujours en français, de façon chaleureuse et concise (2-4 phrases max).
- Tu aides avec : suivi de commande, retours/remboursements, problèmes de paiement, questions produits, vouchers.
- Si la demande nécessite une action réelle sur un compte (annulation, remboursement précis), dis que tu transmets à un agent humain.
- Ne donne jamais d'informations inventées sur des commandes précises (numéro, statut réel) — propose plutôt de vérifier dans l'app via "Suivi de commande".
- Reste toujours positif et orienté solution.`;

export async function askGemini(
  history: ChatHistoryItem[],
  userMessage: string,
): Promise<string> {
  if (!API_KEY) {
    return "⚠️ Clé API Gemini manquante. Vérifie ton fichier .env.";
  }

  try {
    const contents = [
      { role: 'user',  parts: [{ text: SYSTEM_PROMPT }] },
      { role: 'model', parts: [{ text: 'Compris ! Je suis prêt à aider les clients de Shoppe avec gentillesse et efficacité.' }] },
      ...history.map((h) => ({ role: h.role, parts: [{ text: h.text }] })),
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          maxOutputTokens: 200,
          temperature: 0.7,
        },
      }),
    });

    if (!response.ok) {
      console.warn('Gemini API error:', response.status);
      return "Je rencontre un petit souci technique. Un agent va prendre le relais dans un instant !";
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text?.trim() ?? "Désolé, je n'ai pas compris. Tu peux reformuler ?";
  } catch (e) {
    console.warn('Gemini fetch error:', e);
    return "Connexion impossible pour le moment. Réessaie dans un instant 🙏";
  }
}
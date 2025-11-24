import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Helper to get fresh instance with potentially updated key
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// --- CHATBOT (Gemini 3 Pro) ---
export const streamChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  lastMessage: string,
  onChunk: (text: string) => void
) => {
  const ai = getAiClient();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history,
    config: {
      systemInstruction: "You are 'GrowthBot', a helpful educational assistant for the Growth Up platform. You help students with homework and teachers with lesson planning. Keep answers concise and encouraging.",
    },
  });

  const result = await chat.sendMessageStream({ message: lastMessage });
  
  for await (const chunk of result) {
    const c = chunk as GenerateContentResponse;
    if (c.text) {
      onChunk(c.text);
    }
  }
};

// --- IMAGE EDITING (Gemini 2.5 Flash Image - Nano Banana) ---
export const editImageWithPrompt = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = getAiClient();
  // Using gemini-2.5-flash-image for "Nano Banana" capabilities
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: 'image/png', // Assuming PNG for simplicity, usually safe for canvas exports or standardized inputs
          },
        },
        {
          text: prompt,
        },
      ],
    },
  });

  // Extract image from response
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated.");
};

// --- VIDEO GENERATION (Veo) ---
export const generateVideoFromImage = async (base64Image: string, prompt: string): Promise<string> => {
  // Ensure user has selected a key for Veo
  if (window.aistudio && !await window.aistudio.hasSelectedApiKey()) {
     throw new Error("API_KEY_MISSING");
  }

  const ai = getAiClient(); // Re-init with potential new key
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt || "Animate this image cinematically",
    image: {
      imageBytes: base64Image,
      mimeType: 'image/png',
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  // Poll for completion
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5s
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) throw new Error("Video generation failed");

  // Fetch the actual video blob using the key
  const downloadUrl = `${videoUri}&key=${process.env.API_KEY}`;
  return downloadUrl;
};

// --- TEXT GEN (Teacher Tools - Flash) ---
export const generateLessonPlan = async (topic: string): Promise<string> => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Create a brief lesson plan for: ${topic}. Structure it with Objectives, Activities, and Assessment.`,
  });
  return response.text || "Could not generate plan.";
};


import { GoogleGenAI, Type } from "@google/genai";
import { StudioState, ToneAnalysisResult } from "../types";

export const analyzeTone = async (state: StudioState): Promise<ToneAnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `
    Act as a world-class guitar engineer and tech. Analyze the following request:
    
    Song Target: ${state.target.artist} - ${state.target.song} (Section: ${state.target.section})
    User Guitar: ${state.gear.body} with ${state.gear.pickups} pickups.
    User Output: ${state.gear.outputType} (${state.gear.outputModel || state.gear.otherModelDescription}).
    Owned Pedals: ${state.ownedPedals.join(", ")}.
    
    Provide the exact settings to replicate the tone for this specific song section.
    
    IMPORTANT: 
    1. Check the "Owned Pedals" list. If the required tone needs a specific effect (e.g. Fuzz, Wah, Delay) that isn't in the owned list, identify it as "missingPedals".
    2. For the amp, provide detailed knob settings (0-10).
    3. For EVERY owned pedal, specify if it should be 'isActive' and why (the 'reason'). 
    4. Provide a short biography of the artist's guitarist.
    5. Provide guitar knob positions (Volume/Tone 0-10) and pickup selector position.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          advice: { type: Type.STRING },
          missingPedals: { type: Type.ARRAY, items: { type: Type.STRING } },
          artistBio: { type: Type.STRING },
          ampSettings: {
            type: Type.OBJECT,
            properties: {
              model: { type: Type.STRING },
              gain: { type: Type.NUMBER },
              bass: { type: Type.NUMBER },
              mid: { type: Type.NUMBER },
              treble: { type: Type.NUMBER },
              presence: { type: Type.NUMBER },
              reverb: { type: Type.NUMBER },
              description: { type: Type.STRING },
            },
            required: ["model", "gain", "bass", "mid", "treble", "description"]
          },
          pedalChain: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING },
                isActive: { type: Type.BOOLEAN },
                reason: { type: Type.STRING },
                settings: { type: Type.OBJECT },
                color: { type: Type.STRING },
              },
              required: ["name", "isActive", "reason"]
            }
          },
          guitarSetup: {
            type: Type.OBJECT,
            properties: {
              pickupPosition: { type: Type.STRING },
              volume: { type: Type.NUMBER },
              tone: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
            },
            required: ["pickupPosition", "volume", "tone", "explanation"]
          }
        },
        required: ["advice", "missingPedals", "artistBio", "ampSettings", "pedalChain", "guitarSetup"]
      }
    }
  });

  return JSON.parse(response.text);
};

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface TitleGenerationOptions {
  includeFreq: boolean;
  includeChakra: boolean;
  includeEmotion: boolean;
  includeDuration: boolean;
}

export async function generateBulkTitles(
  frequencies: number[],
  intents: string[],
  format: string,
  count: number,
  options: TitleGenerationOptions
) {
  try {
    const prompt = `
      Generate ${count} viral, high-performing YouTube video titles for frequency healing content.
      
      Context:
      - Frequencies: ${frequencies.join(", ")} Hz
      - Intents: ${intents.join(", ")}
      - Format: ${format}
      
      Constraints:
      - Titles must be SEO-optimized and direct (no poetic fluff).
      - Avoid repetition patterns.
      - ${options.includeFreq ? "Include the frequency number(s) in every title." : "Do NOT include frequency numbers."}
      - ${options.includeChakra ? "Include the associated chakra name(s)." : "Do NOT include chakra names."}
      - ${options.includeEmotion ? "Include the specific emotional/physical benefit." : "Focus on the general outcome."}
      - ${options.includeDuration ? "Include the duration/format." : "Do NOT include duration."}
      
      Output Format:
      Return a JSON object with a single key "titles" containing an array of strings.
      Example: { "titles": ["Title 1", "Title 2"] }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(response.text || "{ \"titles\": [] }");
  } catch (error) {
    console.error("Error generating bulk titles:", error);
    return { titles: [] };
  }
}

export async function generateFrequencyCombination(frequencies: number[]) {
  try {
    const prompt = `
      Analyze the combination of these frequencies: ${frequencies.join(", ")} Hz.
      
      1. Identify the synergy (e.g., Grounding + Heart Opening).
      2. Generate 15 combination-based titles.
      3. Generate 5 niche angles/use-cases.
      4. Generate 5 alternative naming directions.
      
      Output Format JSON:
      {
        "synergyDescription": "Short description of the emotional/energetic synergy.",
        "titles": ["Title 1", ...],
        "nicheAngles": ["Angle 1", ...],
        "namingDirections": ["Direction 1", ...]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating combination:", error);
    return null;
  }
}

export async function generateYouTubeTitles(hz: number, chakra: string, intent: string) {
  try {
    const prompt = `
      Generate 5 viral, high-performing YouTube video titles for a frequency healing video.
      Frequency: ${hz}Hz
      Chakra: ${chakra}
      Intent: ${intent}
      
      The titles should be SEO-optimized, click-worthy but spiritual, and follow current trends in the "meditation music" niche.
      Also provide 5 comma-separated tags.
      
      Output format JSON:
      {
        "titles": ["Title 1", "Title 2", ...],
        "tags": "tag1, tag2, tag3..."
      }
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating titles:", error);
    return { titles: ["Error generating titles. Please check API key."], tags: "" };
  }
}

export async function generateThumbnailPrompt(hz: number, chakra: string, mood: string) {
  try {
    const prompt = `
      Create a highly detailed, artistic image generation prompt for a YouTube thumbnail.
      Subject: ${hz}Hz Frequency Meditation
      Chakra: ${chakra}
      Mood: ${mood}
      Aesthetic: Cinematic, spiritual, glowing, deep blacks, organic textures, 8k resolution.
      
      Return just the prompt string.
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt
    });
    
    return response.text || "Error generating prompt";
  } catch (error) {
    console.error("Error generating prompt:", error);
    return "Error generating prompt";
  }
}

export async function generateThumbnailImage(prompt: string) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-image",
            contents: prompt
        });
        
        // Iterate through parts to find the image
        if (response.candidates && response.candidates[0].content.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                }
            }
        }
        return null;
    } catch (error) {
        console.error("Error generating image:", error);
        return null;
    }
}

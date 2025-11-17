
import { GoogleGenAI, Type } from "@google/genai";
import { CareerAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: "zaSyBkOGiS0rKgfxs2exmdD0J1tUVYv0lJGJs" });
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, 2-3 sentence professional summary based on the provided profile."
    },
    skillStrengths: {
      type: Type.ARRAY,
      description: "A list of key skills and strengths identified from the profile.",
      items: { type: Type.STRING }
    },
    skillGaps: {
      type: Type.ARRAY,
      description: "A list of potential skill gaps for career progression based on market trends.",
      items: { type: Type.STRING }
    },
    recommendedCareerPaths: {
      type: Type.ARRAY,
      description: "A list of 2-3 potential career paths with descriptions and suggested roles.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the career path, e.g., 'Cloud Solutions Architect'." },
          description: { type: Type.STRING, description: "A short description of why this path is a good fit." },
          suggested_roles: {
            type: Type.ARRAY,
            description: "A list of specific job titles within this career path.",
            items: { type: Type.STRING }
          }
        },
        required: ['title', 'description', 'suggested_roles']
      }
    },
    recommendedCertifications: {
      type: Type.ARRAY,
      description: "A list of recommended certifications to bridge skill gaps and advance in suggested paths.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the certification." },
          reason: { type: Type.STRING, description: "Why this certification is recommended." }
        },
        required: ['name', 'reason']
      }
    }
  },
  required: ['summary', 'skillStrengths', 'skillGaps', 'recommendedCareerPaths', 'recommendedCertifications']
};

export const analyzeCareerProfile = async (profileText: string): Promise<CareerAnalysis> => {
  if (!profileText.trim()) {
    throw new Error("Profile text cannot be empty.");
  }
  
  const prompt = `
    Analyze the following professional resume/profile. Based on this information and current market trends, provide a detailed career consultation.
    Identify key skill strengths, highlight potential skill gaps for career advancement, and recommend personalized career paths, relevant certifications, and specific job roles.
    
    PROFILE:
    ---
    ${profileText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    const parsedData: CareerAnalysis = JSON.parse(jsonText);
    return parsedData;
  } catch (error) {
    console.error("Error analyzing profile with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from AI. Details: ${error.message}`);
    }
    throw new Error("An unknown error occurred while analyzing the profile.");
  }
};

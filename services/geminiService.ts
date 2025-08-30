import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

// Per coding guidelines, the API key is sourced directly from the pre-configured 
// 'process.env.API_KEY' environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        analysis: {
            type: Type.ARRAY,
            description: "Detailed analysis of the copywriting text, broken down into sections.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: {
                        type: Type.STRING,
                        description: "The title of the analysis section (e.g., 'Structural Analysis')."
                    },
                    content: {
                        type: Type.ARRAY,
                        description: "A list of points or a detailed paragraph for the analysis section.",
                        items: { type: Type.STRING }
                    }
                }
            }
        },
        generated_copy: {
            type: Type.ARRAY,
            description: "Three new, optimized versions of the copywriting for A/B testing.",
            items: {
                type: Type.OBJECT,
                properties: {
                    version: {
                        type: Type.STRING,
                        description: "The version identifier (e.g., 'Version A')."
                    },
                    headline: {
                        type: Type.STRING,
                        description: "The generated headline."
                    },
                    body: {
                        type: Type.STRING,
                        description: "The generated body copy."
                    },
                    cta: {
                        type: Type.STRING,
                        description: "The generated call-to-action."
                    }
                }
            }
        }
    }
};

export const analyzeCopywriting = async (text: string): Promise<AnalysisResult> => {
    try {
        const prompt = `
        You are an expert copywriter and marketing analyst specializing in e-commerce.
        Analyze the following e-commerce copywriting text extracted from a successful product page. The text is in Korean.
        Provide a deep, structured analysis and then generate three new, optimized versions of the copy.
        Return the entire response in the specified JSON format.

        Original Text to Analyze:
        ---
        ${text}
        ---

        Analysis Breakdown:
        1.  **Structural Analysis**: Identify and describe the pattern of the Headline, Body, and Call-to-Action (CTA).
        2.  **Emotional Analysis**: Describe the emotional journey the copy intends to take the customer on.
        3.  **Persuasion Techniques**: Identify techniques used, such as AIDA, PAS, social proof, scarcity, urgency, etc.
        4.  **Key Selling Points**: Extract the core value propositions and unique selling points being emphasized.
        5.  **Optimization Suggestions**: Provide actionable suggestions for improving the original copy.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonString = response.text.trim();
        const result: AnalysisResult = JSON.parse(jsonString);
        return result;

    } catch (error) {
        console.error("Error analyzing copywriting:", error);
        throw new Error("Failed to get analysis from AI. Please check your Gemini API key and try again.");
    }
};
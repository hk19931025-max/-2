import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Note: In a real production app, ensure the API key is handled securely (e.g., backend proxy).
// For this demo, we assume process.env.API_KEY is available or the user will provide it.
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI features will run in mock mode or fail.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const analyzeContractRisks = async (contractText: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "AI Assistant: Please configure your API KEY to analyze this contract. \n\nMock Analysis: The contract appears standard, but please verify the indemnity clauses in Section 4.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a legal expert assistant. Analyze the following contract summary for potential risks and missing clauses. Keep it concise (under 100 words). \n\nContract Text: ${contractText}`,
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please try again later.";
  }
};

export const generateApprovalComment = async (context: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "基于当前合同条款和预算情况，建议批准该申请。";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a professional, short approval comment for a corporate contract approval workflow based on this context: ${context}. Language: Chinese.`,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "同意。";
  }
};
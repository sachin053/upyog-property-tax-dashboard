import axios from "axios";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const askGemini = async (question, summary) => {
  if (!API_KEY) {
    return "⚠️ Gemini API key not configured. Please set VITE_GEMINI_API_KEY in your .env file and restart the dev server.";
  }

  const prompt = `You are a Property Tax Analytics Expert for the UPYOG platform.
You have access to the following data summary:

${summary}

Based on this data, please answer the user's question accurately and concisely.
Provide numbers with proper formatting (use commas for thousands, ₹ for currency).
If the data doesn't contain the information needed, say "I don't have that information in the current dataset."

User Question: ${question}`;

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          topK: 40,
          maxOutputTokens: 1024,
        },
      }
    );

    // Extract text from response
    if (response?.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      return response.data.candidates[0].content.parts[0].text;
    }

    return "Unable to generate response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);

    if (error.response?.status === 401) {
      return "❌ Invalid API key. Please check your VITE_GEMINI_API_KEY in .env";
    }

    if (error.response?.status === 429) {
      return "⏳ Rate limit exceeded. Please wait a moment and try again.";
    }

    if (error.response?.status === 400) {
      const errorMsg = error.response?.data?.error?.message || "Bad request";
      return `❌ Error: ${errorMsg}`;
    }

    if (error.code === "ECONNREFUSED") {
      return "❌ Unable to connect to Gemini API. Please check your internet connection.";
    }

    return `❌ Error: ${error.message}. Please try again.`;
  }
};
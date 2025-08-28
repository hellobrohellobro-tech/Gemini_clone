
import {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
  } from "@google/generative-ai";
  
  const apiKey = "AIzaSyCmh-G_JworxsZF8VQNc1xFvAD6Xzhsmvg";
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });
  
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  };
  
  async function run(prompt) {
    // Start a new chat session with the specified configuration
    const chatSession = model.startChat({
        generationConfig,
        history: [], // Initialize with an empty history
    });

    try {
        // Send the message and wait for the response
        const result = await chatSession.sendMessage(prompt) // Log the response text for debugging
        console.log(result.response.text());
        // Return the response text
        return result.response.text();
    } catch (error) {
        // Log any errors that occur during the message sending process
        console.error("Error during chat session:", error);
        throw error; // Rethrow the error for further handling if needed
    }
}
 export default run;
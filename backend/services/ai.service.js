import { CohereClient } from "cohere-ai";

const cohere = new CohereClient({
  token: process.env.CHAT_API_KEY,
});

export const generateRecipe = async (foodName) => {
  try {
    const response = await cohere.chat({
      model: "command-r-08-2024", // Latest stable model
      message: `Create a detailed recipe for ${foodName}. Include:
- Recipe title
- Ingredients list with quantities
- Step-by-step cooking instructions
- Preparation time
- Cooking time
- Servings
- Any helpful cooking tips`,
      temperature: 0.7,
      max_tokens: 1500,
    });

    return response.text;
  } catch (error) {
    console.error("Cohere API Error:", error);
    throw new Error(`Failed to generate recipe: ${error.message}`);
  }
};
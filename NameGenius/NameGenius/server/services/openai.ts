import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface GeneratedName {
  name: string;
  tagline: string;
}

export async function generateBusinessNames(
  businessType: string,
  tone: string,
  keyword?: string
): Promise<GeneratedName[]> {
  try {
    const keywordText = keyword ? ` Try to include a subtle reference to "${keyword}".` : "";
    
    const prompt = `Generate 8 creative business name ideas for a ${businessType} that sounds ${tone}.${keywordText} Make the names feel brandable, unique, and modern. For each name, also provide a short, catchy tagline (maximum 6 words).

Return the response as a JSON object with this exact format:
{
  "names": [
    {
      "name": "Business Name Here",
      "tagline": "Short tagline here"
    }
  ]
}

Guidelines:
- Names should be memorable and easy to pronounce
- Avoid cliché words or overused terms
- Make names feel professional yet approachable
- Taglines should complement the business name
- Ensure names are brandable and could work as domain names
- Be creative and avoid generic combinations`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a creative branding expert specializing in business name generation. You create unique, memorable names that feel modern and professional."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.9,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    if (!result.names || !Array.isArray(result.names)) {
      throw new Error("Invalid response format from OpenAI");
    }

    return result.names.map((item: any) => ({
      name: item.name || "Unnamed Business",
      tagline: item.tagline || "Your success starts here"
    }));

  } catch (error) {
    console.error("Error generating business names:", error);
    throw new Error("Failed to generate business names: " + (error as Error).message);
  }
}

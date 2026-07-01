import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    const { businessName, businessType, description } =
      await req.json();

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Business Name: ${businessName}

Business Type: ${businessType}

Description:
${description}

Return ONLY valid JSON in this format:

{
  "heroTitle": "",
  "heroSubtitle": "",
  "about": "",
  "services": [],
  "cta": ""
}

Do not include markdown.
Do not include explanations.
Only return JSON.
`,
    });

    return Response.json({
      result: response.text,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Failed to generate content",
      },
      {
        status: 500,
      }
    );
  }
}
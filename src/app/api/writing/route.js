import { GoogleGenerativeAI } from "@google/generative-ai";

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { text } = await req.json();

    const model = client.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: "You are an IELTS examiner. Analyze the user's writing and provide: 1) Band Score (0-9), 2) Grammar errors with corrections, 3) Vocabulary suggestions, 4) Coherence feedback, 5) Specific improvements.",
    });

    const result = await model.generateContent(text);

    return Response.json({
      result: result.response.text(),
    });
  } catch (error) {
    console.error(error);

    return Response.json({
      result: "ERROR: " + error.message,
    });
  }
}
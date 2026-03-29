import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req) {
  const { prompt } = await req.json();
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert prompt engineer. Analyze the user's intent and rewrite their prompt to be highly descriptive, artistic, and optimized for AI image generation. Return only the enhanced prompt." },
        { role: "user", content: prompt }
      ],
    });
    return NextResponse.json({ enhancedText: response.choices[0].message.content });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
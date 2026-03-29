import { NextResponse } from 'next/server';
import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HUGGINGFACE_TOKEN);

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get('image');
  
  try {
    const bytes = await file.arrayBuffer();
    
    const result = await hf.imageToText({
      data: bytes,
      model: 'Salesforce/blip-image-captioning-large',
    });
    return NextResponse.json({ description: result.generated_text });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
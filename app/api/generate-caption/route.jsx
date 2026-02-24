import { AssemblyAI } from 'assemblyai';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { audioFileUrl } = await req.json();

    // Check if the audioFileUrl is provided
    if (!audioFileUrl) {
      return NextResponse.json({ error: 'audioFileUrl is required' }, { status: 400 });
    }

    // Initialize AssemblyAI client
    const client = new AssemblyAI({
      apiKey: process.env.CAPTION_API, // Ensure this is set in your environment variables
    });

    // Configuration for transcription
    const config = {
      audio_url: audioFileUrl,
    };

    // Transcribe audio
    const transcript = await client.transcripts.transcribe(config);

    // Log transcript for debugging
    console.log('Transcript:', transcript);

    // Return result
    return NextResponse.json({ result: transcript.words });
  } catch (e) {
    console.error('Error in transcription:', e);

    // Return error message
    return NextResponse.json({ error: e.message || 'An error occurred' }, { status: 500 });
  }
}

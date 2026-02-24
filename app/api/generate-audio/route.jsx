import { storage } from "@/configs/FirebaseConfig";
import textTospeech from "@google-cloud/text-to-speech";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { NextResponse } from "next/server";

const client = new textTospeech.TextToSpeechClient({
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function POST(req) {
  const { text, id } = await req.json();

  // Validate input
  if (!text || typeof text !== 'string' || text.trim() === '') {
    return NextResponse.json({ error: 'Invalid text input' }, { status: 400 });
  }
  if (!id || typeof id !== 'string' || id.trim() === '') {
    return NextResponse.json({ error: 'Invalid ID input' }, { status: 400 });
  }

  // Sanitize id and ensure a valid filename
  const sanitizedId = id.replace(/[^a-zA-Z0-9-_]/g, ''); // Remove special characters
  const fileName = `${sanitizedId}.mp3`;
  const storageRef = ref(storage, `my-ai-short-video-generator/${fileName}`);

  // Construct the request for Text-to-Speech
  const request = {
    input: { text: text.trim() },
    voice: { languageCode: 'en-US', ssmlGender: 'FEMALE' },
    audioConfig: { audioEncoding: 'MP3' },
  };

  try {
    // Perform the text-to-speech request
    const [response] = await client.synthesizeSpeech(request);

    // Validate the response
    if (!response || !response.audioContent) {
      return NextResponse.json({ error: 'Audio generation failed: No audio content' }, { status: 500 });
    }

    // Convert audioContent to Buffer
    const audioBuffer = Buffer.from(response.audioContent, 'binary');

    // Upload audio to Firebase Storage
    const snapshot = await uploadBytes(storageRef, audioBuffer, {
      contentType: 'audio/mp3',
    });

    // Get the download URL
    const downloadUrl = await getDownloadURL(snapshot.ref);

    console.log('Download URL:', downloadUrl);

    return NextResponse.json({ Result: downloadUrl });

  } catch (error) {
    console.error('Error:', error.message, error.stack);
    return NextResponse.json({ error: 'Error generating audio or uploading to Firebase' }, { status: 500 });
  }
}

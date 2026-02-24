import Replicate from "replicate";
import { ref, uploadString, getDownloadURL } from "firebase/storage";
import { storage } from "@/configs/FirebaseConfig";
import axios from "axios";
import { NextResponse } from "next/server";

const ConvertImage = async (imageUrl) => {
  try {
    const resp = await axios.get(imageUrl, { responseType: "arraybuffer" });
    const base64Image = Buffer.from(resp.data, "binary").toString("base64");
    return base64Image;
  } catch (e) {
    console.error("Error in ConvertImage:", e);
    throw new Error("Failed to convert image");
  }
};

export async function POST(req) {
  try {
    const { prompt } = await req.json();
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    });

    const input = {
      prompt: prompt,
      height: 1280,
      width: 1024,
      num_outputs: 1,
    };

    const output = await replicate.run(
      "bytedance/sdxl-lightning-4step:5599ed30703defd1d160a25a63321b4dec97101d98b4674bcc56e41f62f35637",
      { input }
    );

    console.log("Replicate output:", output);

    const base64Image =
      "data:image/png;base64," + (await ConvertImage(output[0]));
    const fileName = "my-ai-short-video-generator/" + Date.now() + ".png";
    const storageRef = ref(storage, fileName);

    await uploadString(storageRef, base64Image, "data_url");
    const downloadUrl = await getDownloadURL(storageRef);

    return NextResponse.json({ result: downloadUrl });
  } catch (e) {
    console.error("Error in API handler:", e);
    return NextResponse.json(
      { error: "Failed to generate image", details: e.message },
      { status: 500 }
    );
  }
}

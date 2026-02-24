"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import SelectTopic from "./_components/SelectTopic";
import SelectStyle from "./_components/SelectStyle";
import SelectDuration from "./_components/SelectDuration";
import CustomLoading from "@/components/ui/CustomLoading";
import { v4 as uuidv4 } from "uuid";
import { VideoDataContext } from "@/app/_context/VideoDataContext";
import { db } from "@/configs/db";
import { Users, VideoData } from "@/configs/schema";
import { useUser } from "@clerk/nextjs";
import PlayerDialog from "../_components/PlayerDialog";
import { UserDetailContext } from "@/app/_context/UserDetailContext";
import { toast } from "@/hooks/use-toast";
import { eq } from "drizzle-orm";


function CreateNew() {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false); // For managing the loading state
  const [videoScript, setVideoScript] = useState();
  const [audioFileUrl, setAudioFileUrl] = useState();
  const [captions, setCaptions] = useState();
  const [imageList, setImageList] = useState();
  const [playvideo,setPlayVideo]=useState(false);
  const [videoId,setVideoid]=useState();
  const { userDetail, setUserDetail } = useContext(UserDetailContext) || {};
 
  const { videoData, setVideoData } = useContext(VideoDataContext);
  const {user}=useUser();

  const onHandleInputChange = (fieldName, fieldValue) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  };

  const onCreateClickHandler = async () => {
 //   if (!(userDetail?.credits >= 0)) {
  //    toast("You do not have enough credits");
    //  return;
 /// }
  
    setLoading(true);  // Show loading state
    try {
      const scriptData = await GetVideoScript();
      if (scriptData) {
        const audioUrl = await GenerateAudioFile(scriptData);
        if (audioUrl) {
          const captionsData = await GenerateAudioCaption(audioUrl, scriptData);
          await GenerateImage(scriptData); // Ensure images are generated after audio/captions
          console.log("Video creation completed:", {
            videoScript: scriptData,
            audioFileUrl: audioUrl,
            captions: captionsData,
            imageList,
          });
        } else {
          console.error("Audio URL generation failed");
        }
      } else {
        console.error("Video script data is invalid. Aborting process.");
      }
    } catch (error) {
      console.error("Error in video creation process:", error);
    } finally {
      setLoading(false); // End loading state after all processes
    }
  };
  

  // Get Video Script
  const GetVideoScript = async () => {
    setLoading(true);
    const prompt = `write a script to generate ${formData.duration} video on topic: ${formData.topic} along with AI image prompt in ${formData.imageStyle} format for each scene and give me result in JSON format with image prompt and ContentText as fields. Note: The time line of the video should be according to:  ${formData.duration} like increase 25% more words than the original words but compplete the timeline(video should be more than the given duration but not less than of it, like do whatever video length can got beyond of given timing but not less. If u need to increase more words like right now for 120 seconds video u are generating 120 words or 140 words generate 140 minimum words for 120 seconds video and max 160 for 120 seconds video and for 60 seconds remain the quota of it as it is but it should be not less than 1 minute) and also include "the end Thanks for Watch......." word in the script and "`;
  
    try {
      const resp = await axios.post('/api/get-video-script', { prompt });
  
      if (resp.data.result && Array.isArray(resp.data.result.video_script)) {
        const videoScript = resp.data.result.video_script;
        console.log("Extracted video script:", videoScript);
  
        setVideoData((prev) => ({
          ...prev,
          videoScript: videoScript,
        }));
        setVideoScript(videoScript); // ensures videoscript is correctly set
        console.log("Stored video script:", videoScript);
  
        return videoScript;
      } else {
        console.error("Invalid API response:", resp.data);
        return null;
      }
    } catch (error) {
      console.error("Error fetching video script:", error);
      return null;
    } finally {
     
    }
  };
  
// Generate Audio File
const GenerateAudioFile = async (videoScriptData) => {
  if (!Array.isArray(videoScriptData) || videoScriptData.length === 0) {
    console.error("Invalid or empty videoScriptData:", videoScriptData);
    return null;
  }

  setLoading(true);

  try {
    const id = uuidv4();
    const script = videoScriptData
      .map((item) => item.ContentText)
      .filter(Boolean)
      .join(" "); // Combine valid ContentText values

    console.log("Generated script for audio:", script);

    const resp = await axios.post('/api/generate-audio', { text: script, id });

    // Check the `Result` field instead of `result`
    if (resp.data.Result) {
      const audioUrl = resp.data.Result; // Extract the audio URL from `Result`
      setVideoData((prev) => ({
        ...prev,
        audioFileUrl: audioUrl,
      }));
      setAudioFileUrl(audioUrl); // Update audio URL
      return audioUrl; // Return audio URL for further use
    } else {
      console.error("Audio generation failed, response:", resp.data);
      return null;
    }
  } catch (error) {
    console.error("Error generating audio:", error);
    return null;
  } finally {

  }
};



// Generate Audio Captions
const GenerateAudioCaption = async (audioFileUrl, videoScriptData) => {
  if (!audioFileUrl || !Array.isArray(videoScriptData) || videoScriptData.length === 0) {
    console.error("Invalid parameters for caption generation:", { audioFileUrl, videoScriptData });
    return null;
  }

  try {
    const resp = await axios.post('/api/generate-caption', {
      audioFileUrl,
      videoScriptData,
    });

    if (resp.data.result) {
      console.log("Generated captions successfully:", resp.data.result);
      setVideoData((prev) => ({
        ...prev,
        captions: resp.data.result,
      }));
      return resp.data.result;
    } else {
      console.error("Caption generation failed, response:", resp.data);
      return null;
    }
  } catch (error) {
    console.error("Error generating captions:", error);
    return null;
  }
};


  

  // Generate Images
const GenerateImage = async (videoScriptData) => {
  if (!Array.isArray(videoScriptData) || videoScriptData.length === 0) {
    console.error("Invalid videoScriptData for image generation:", videoScriptData);
    return;
  }

  const images = [];

  for (const element of videoScriptData) {
    if (!element.image_prompt) { // Updated to 'image_prompt'
      console.error("Missing image_prompt for script element:", element);
      continue;
    }

    try {
      console.log("Generating image for prompt:", element.image_prompt); // Updated to 'image_prompt'
      const response = await axios.post("/api/generate-image", {
        prompt: element.image_prompt, // Use 'image_prompt'
      });

      if (response.data.result) {
        images.push(response.data.result);
      } else {
        console.error("Image generation failed for prompt:", element.image_prompt); // Updated to 'image_prompt'
      }
    } catch (error) {
      console.error("Error generating image for prompt:", element.image_prompt, error); // Updated to 'image_prompt'
    }
  }

  setVideoData((prev) => ({
    ...prev,
    imageList: images,
}));

  setImageList(images);
};
  
useEffect(() => {
  if (Object.keys(videoData).length === 4) {
      console.log("Saving video data...");
      SaveVideoData(videoData);
  }
}, [JSON.stringify(videoData)]); // Serialize for deep equality check



  //Drizzle Database storing the Data CODE:
   const SaveVideoData = async (videoData)=>{
       setLoading(true)
       const result= await db.insert(VideoData).values({
          script:videoData?.videoScript,
          audioFileUrl:videoData?.audioFileUrl,
          captions:videoData?.captions,
          imageList:videoData?.imageList,
          createdBy: user?.primaryEmailAddress?.emailAddress
       }).returning({id:VideoData?.id})
       
    // await  UpdateUserCredits();
       setVideoid(result[0].id);
       setPlayVideo(true)
       console.log(result);
       setLoading(false);

   }
    /*
   const UpdateUserCredits = async (email) => {
    if (!email || typeof email !== "string") {
      console.error("Invalid email provided:", email); // Log email for debugging
      return;
    }
  
    try {
      console.log("Fetching user with email:", email);
  
      // Fetch current user credits
      const user = await db
        .select({ credits: Users.credits })
        .from(Users)
        .where(eq(Users.email, email))
        .limit(1);
  
      if (!user || user.length === 0) {
        console.error("User not found with email:", email);
        return;
      }
  
      const currentCredits = user[0].credits;
  
      if (currentCredits < 10) {
        console.error("Insufficient credits for user:", email);
        return;
      }
  
      // Subtract 10 credits
      const updatedCredits = currentCredits - 10;
  
      // Update the credits
      const result = await db
        .update(Users)
        .set({ credits: updatedCredits })
        .where(eq(Users.email, email))
        .returning({ credits: Users.credits });
  
      console.log("Credits updated successfully:", result);
      return result;
    } catch (error) {
      console.error("Error updating user credits:", error);
      throw error;
    }
  };
  */
  

  return (
    <div className="md:px-20">
      <h2 className="font-bold text-4xl text-cyan-800 text-center">Create New</h2>

      <div className="mt-10 shadow-md p-10">
        <SelectTopic onUserSelect={onHandleInputChange} />
        <SelectStyle onUserSelect={onHandleInputChange} />
        <SelectDuration onUserSelect={onHandleInputChange} />

        <Button
          className="mt-10 w-full text-cyan-900 bg-cyan-100 hover:text-white hover:bg-cyan-800 hover:duration-300 rounded-lg"
          onClick={onCreateClickHandler}
          disabled={loading}
        >
          {loading ? "Generating..." : "Create Short Video"}
        </Button>
      </div>

      <CustomLoading loading={loading} />
      <PlayerDialog playvideo={playvideo} videoId={videoId}/>
    </div>
  );
}

export default CreateNew;

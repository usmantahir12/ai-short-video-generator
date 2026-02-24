import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Player } from '@remotion/player';
import RemotionVideo from './RemotionVideo';
import { Button } from '@/components/ui/button';
import { db } from '@/configs/db';
import { VideoData } from '@/configs/schema';
import { eq } from 'drizzle-orm';
import { useRouter } from 'next/navigation';

function PlayerDialog({ playvideo, videoId }) {
  const [openDialog, setOpenDialog] = useState(false);
  const [videoData, setVideoData] = useState();
  const [durationInFrames, setDurationInFrames] = useState(30); // Default to 1 second at 30fps
  const router = useRouter();

  useEffect(() => {
    if (playvideo) {
      setOpenDialog(true); // Open the dialog if playvideo is true
    } else {
      setOpenDialog(false); // Close the dialog if playvideo is false
    }
    if (videoId) GetVideoData();
  }, [playvideo, videoId]);

  const GetVideoData = async () => {
    const result = await db.select().from(VideoData).where(eq(VideoData.id, videoId));
    setVideoData(result[0]);
  };

  return (
    <Dialog open={openDialog}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle className="text-3xl font-bold my-5">Your Video is Ready</DialogTitle>
        <div className="flex justify-center">
          <Player
            className="border-4 border-gray-900 rounded-3xl cursor-pointer" // Added Tailwind styles
            component={RemotionVideo}
            durationInFrames={Number(durationInFrames.toFixed(0))} // Ensure at least 1 frame
            compositionWidth={300}
            compositionHeight={450}
            fps={30}
            controls
            inputProps={{
              ...videoData,
              setDurationInFrames, // Pass it correctly
            }}
          />
        </div>
        <br/>
        <br/>
        <div className="flex justify-between px-5 my-5">
  <Button
    className="bg-cyan-100 text-emerald-800 hover:bg-cyan-700 hover:text-white hover:duration-300 rounded-full"
    variant="ghost"
    onClick={() => {
      router.replace('/dashboard');
      setOpenDialog(false);
    }}
  >
    Cancel
  </Button>
  <Button className="bg-cyan-100 text-emerald-800 hover:bg-cyan-700 hover:text-white hover:duration-300 rounded-full">
    Export
  </Button>
</div>

      </DialogHeader>
    </DialogContent>
  </Dialog>
  
  );
}

export default PlayerDialog;

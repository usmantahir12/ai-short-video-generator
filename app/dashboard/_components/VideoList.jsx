import React, { useState } from 'react';
import { Thumbnail } from '@remotion/player';
import RemotionVideo from './RemotionVideo';
import PlayerDialog from './PlayerDialog';

function VideoList({ videoList }) {
  const [openPlayDialog, setOpenPlayerDialog] = useState(false);
  const [videoId, setVideoId] = useState();

  return (
    <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-5 gap-y-10">

      {videoList?.length > 0 ? (
        videoList.map((video, index) => (
          <div
            key={index}
            className="cursor-pointer hover:scale-110 transition-all"
            onClick={() => {
              setOpenPlayerDialog(true); // Open the dialog
              setVideoId(video.id); // Set selected video ID
            }}
          >
            <Thumbnail
              component={RemotionVideo}
              compositionWidth={250}
              compositionHeight={350}
              frameToDisplay={30}
              durationInFrames={120}
              fps={30}
              style={{
                borderRadius: 15,
                
              }}
              inputProps={{
                ...video, // Pass video properties
                setDurationInFrames: (v) => console.log(v), // Corrected function name
              }}
            />
          </div>
        ))
      ) : (
        <p>No videos found.</p> // Handle empty list
      )}
      <PlayerDialog playvideo={openPlayDialog} videoId={videoId} />
    </div>
  );
}

export default VideoList;

 "use client"

import { Button } from '@/components/ui/button'
import React, { useContext, useEffect, useState } from 'react'
import EmptyState from './_components/EmptyState';
import Link from 'next/link';
import { db } from '@/configs/db';
import { VideoData } from '@/configs/schema';
import { eq } from 'drizzle-orm';
import { useUser } from '@clerk/nextjs';
import VideoList from './_components/VideoList';



function Dashboard(){
   const[videoList, setVideoList]=useState([]);

   const {user}=useUser();

   useEffect(()=>{
    user&&GetVideoList();
   },[user])


// Used to Get User Video
   const GetVideoList=async()=>{
    const result = await db.select().from(VideoData)
    .where(eq(VideoData?.createdBy,user?.primaryEmailAddress?.emailAddress ));

    console.log (result);
    setVideoList(result);
   }

  return (
    <div>
      <div className='flex justify-between items-center'>
        <h2 className='font-bold text-5xl text-cyan-800'> Dashboard</h2>
         <Link href={'/dashboard/create-new'}>
        <Button className="bg-cyan-100 text-emerald-800 hover:bg-cyan-700 hover:text-white hover:duration-300 rounded-full">
          + Create New </Button>
          </Link>
          
      </div>
    
    {/* Empty State */}
    {videoList?.length==0&&<div>
        <EmptyState/>
    </div>}

    {/* Video List */}
     <VideoList videoList={videoList} />

    </div>
  )
}

export default Dashboard
import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import Image from 'next/image';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

const CustomLoading = ({ loading }) => {
  return (
    <AlertDialog open={loading}>
      <AlertDialogContent className=" border-4 border-cyan-800 rounded-lg bg-white ">
       
      <AlertDialogTitle>
  <VisuallyHidden>This is a hidden title</VisuallyHidden>
</AlertDialogTitle>
<div className="flex flex-col items-center justify-center ">
  <Image
    src="/loading.gif"
    width={150} // Adjust size as needed
    height={150}
    alt="Loading GIF"
    className="mb-4"
  />
  <h2 className="bg-white text-cyan-900  text-lg ">Generating your video...Do Not Refresh</h2>
</div>


        {/* Ensure no <h2> inside <p> */}
        <AlertDialogDescription>
          {/* Change to valid HTML structure */}
          
        </AlertDialogDescription>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CustomLoading;

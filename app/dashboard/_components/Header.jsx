'use client';

import { UserDetailContext } from '@/app/_context/UserDetailContext';
import { Button } from '@/components/ui/button';
import { UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import { useContext } from 'react';

function Header() {
    
  const { userDetail, setUserDetail } = useContext(UserDetailContext) || {};

  return (
    <div className='p-3 px-5 flex items-center justify-between '>
      <div className='flex gap-2 items-center'>
        <Image src={'/logo.png'} width={30} height={30} alt={'Logo'} />
        <h2 className='font-bold text-xl'>Quick AI Video Generator</h2>
      </div>
      <div className='flex gap-3 items-center'>
        <div className='flex gap-2 items-center'>
          <Image src={'/dollar.png'} width={20} height={20} alt='COIN PHOTO' />
          <h2>{userDetail?.credits || 0}</h2>
        </div>
        <Button className="bg-cyan-100 text-emerald-800 hover:bg-cyan-700 hover:text-white hover:duration-300 rounded-full">
          Dashboard
        </Button>
        <UserButton />
      </div>
    </div>
  );
}

export default Header;

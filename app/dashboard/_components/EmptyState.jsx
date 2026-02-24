import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const EmptyState = () => {
  return (
    <div className='p-5 py-24 flex items-center flex-col mt-10 border-2 border-dashed'>
        <h2>You don't have Created any Short Video</h2>
        <Link href={'/dashboard/create-new'}>
        <Button className='bg-cyan-100 text-emerald-800 hover:bg-cyan-700 hover:text-white hover:duration-300 rounded-xl'>Create New Short Video</Button>
        </Link>
        </div>

  )
}

export default EmptyState
"use client";
import { CircleUser, FileVideo, PanelsTopLeft, ShieldPlus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const SideNav = () => {
  const MenuOption = [
    {
      id: 1,
      name: 'dashboard',
      path: '/dashboard',
      icon: PanelsTopLeft,
    },
    {
      id: 2,
      name: 'Create',
      path: '/dashboard/create-new',
      icon: FileVideo,
    },
    {
      id: 3,
      name: 'Subscriptions',
      path: '/dashboard/subscriptions',
      icon: ShieldPlus,
    },
    {
      id: 4,
      name: 'Log Out ',
      path: '/sign-up', // Correct way to reference your route

      icon: CircleUser,
    }
    
  ];

  const path = usePathname();
  console.log(path);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 h-screen shadow-md p-5 flex flex-col justify-between sticky top-16 z-10 bg-white">
        <div className="grid gap-3">
          {MenuOption.map((item, index) => (
            <Link href={item.path} key={index}>
              <div
                key={item.id}
                className={`flex items-center gap-3 p-3 hover:bg-cyan-700 hover:text-white rounded-full cursor-pointer hover:duration-300 ${
                  path === item.path ? 'bg-cyan-700 text-white' : ''
                }`}
              >
                <item.icon />
                <h2>{item.name}</h2>
              </div>
            </Link>
          ))}
        </div>

        {/* Cyan box with "Buy More +" button */}
        <div className="bg-cyan-200 hover:bg-cyan-800 hover:duration-300 rounded-lg p-8 text-center mt-5 relative -top-8">
          <Link href="/subscriptions">
            <button className="bg-white hover:bg-emerald-600 text-cyan-800 hover:text-white font-bold py-2 px-4 rounded-full hover:duration-300">
              Buy More +
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SideNav;

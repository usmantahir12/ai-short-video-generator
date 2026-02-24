import Image from 'next/image';
import React, { useState } from 'react';

const SelectStyle = ({ onUserSelect }) => { // Accept onUserSelect as a prop
  const styleOptions = [
    {
      name: 'Realistic',
      image: '/realistic.jpg',
      alt: 'A realistic style image',
      priority: true // Set priority to true for LCP images
    },
    {
      name: 'Cartoon',
      image: '/cartoon.jpg',
      alt: 'A cartoon style image'
    },
    {
      name: 'Comic',
      image: '/comic.jpg',
      alt: 'A comic style image'
    },
    {
      name: 'Water-Color',
      image: '/watercolor.jpg',
      alt: 'A watercolor style image'
    },
    {
      name: 'GTA',
      image: '/gta.jpg',
      alt: 'An image in the GTA art style'
    }
  ];

  const [selectedOption, setSelectedOption] = useState();

  return (
    <div className="mt-7">
      <h2 className="font-bold text-2xl text-cyan-800 mb-2">Style</h2>
      <p className="text-gray-600 mb-4">Select Your Video Style!</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5 mt-3">
        {styleOptions.map((item) => (
          <div
            key={item.name}
            className={`relative hover:scale-110 transition-all cursor-pointer rounded-xl ${
              selectedOption === item.name && 'border-cyan-500 border-4'
            }`}
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={100}
              height={100}
              className="h-48 object-cover rounded-lg w-full"
              priority={item.priority || false} // Add priority only if specified
              onClick={() => {
                setSelectedOption(item.name);
                if (onUserSelect) {
                  onUserSelect('imageStyle', item.name); // Call onUserSelect if it exists
                }
              }}
            />
            <h2 className="absolute p-1 bg-black bottom-0 w-full text-cyan-50 text-center rounded-b-lg">
              {item.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectStyle;

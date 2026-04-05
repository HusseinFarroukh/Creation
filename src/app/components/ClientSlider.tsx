'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function ClientSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 1 ? 0 : 1));
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden bg-gray-100 py-12">
      {/* Slider Container */}
      <div 
        className="flex transition-transform duration-1000 ease-in-out" 
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        <div className="min-w-full flex justify-center items-center px-4">
          <div className="grid grid-cols-4 gap-8">
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
          </div>
        </div>
        <div className="min-w-full flex justify-center items-center px-4">
          <div className="grid grid-cols-4 gap-8">
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
            <div className="flex justify-center">
              <Image
                src="/world-wide-web.png"
                alt="client logo"
                width={100}
                height={200}
                className="hover:scale-110 transition-transform duration-300"
              ></Image>
            </div>
          </div>
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center gap-2 mt-6">
        <div 
          className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentSlide === 0 ? 'bg-orange-500' : 'bg-gray-300'}`}
        ></div>
        <div 
          className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentSlide === 1 ? 'bg-orange-500' : 'bg-gray-300'}`}
        ></div>
      </div>
    </div>
  );
} 
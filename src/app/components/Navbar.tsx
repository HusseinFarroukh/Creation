'use client';

import { useState, useEffect } from 'react';
import LINK from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = 1500; // Duration in milliseconds
      let startTime: number | null = null;

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function for smooth acceleration and deceleration
        const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        
        window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));

        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <nav className={`bg-black fixed w-full z-50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="flex justify-between items-center">
        <div>
          <LINK href="#home-title" onClick={(e) => smoothScroll(e, 'home-title')}>
            <Image
              src="/white 1.png"
              alt="About us image"
              width={200}
              height={70}
              className="ml-4 mb-3"
            ></Image>
          </LINK>
        </div>
        <ul className="flex justify-end p-6">
          <LINK href="#home-title" onClick={(e) => smoothScroll(e, 'home-title')}>
            <li className="uppercase mr-6 text-[16px] text-orange-500 transition duration-300 ease-in-out font-['Calibri'] font-bold animate-fade-in-up animation-delay-100">
              Home
            </li>
          </LINK>
          <LINK href="#about-title" onClick={(e) => smoothScroll(e, 'about-title')}>
            <li className="uppercase mr-6 text-[16px] hover:text-orange-500 transition duration-300 ease-in-out font-['Calibri'] font-semibold animate-fade-in-up animation-delay-200">
              About
            </li>
          </LINK>
          <LINK href="#services-title" onClick={(e) => smoothScroll(e, 'services-title')}>
            <li className="uppercase mr-6 text-[16px] hover:text-orange-500 transition duration-300 ease-in-out font-['Calibri'] font-semibold animate-fade-in-up animation-delay-300">
              Services
            </li>
          </LINK>
          <LINK href="#contact-title" onClick={(e) => smoothScroll(e, 'contact-title')}>
            <li className="uppercase mr-6 text-[16px] hover:text-orange-500 transition duration-300 ease-in-out font-['Calibri'] font-semibold animate-fade-in-up animation-delay-400">
              Contact us
            </li>
          </LINK>
        </ul>
      </div>
    </nav>
  );
} 
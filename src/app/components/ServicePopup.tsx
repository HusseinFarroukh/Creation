'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface ServicePopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  image: string | null;
}

export default function ServicePopup({ isOpen, onClose, title, description, image }: ServicePopupProps) {
  const [mounted, setMounted] = useState(false);
  const [popupAnimationClasses, setPopupAnimationClasses] = useState('opacity-0 scale-95');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen) {
      setMounted(true);
      timer = setTimeout(() => {
        setPopupAnimationClasses('opacity-100 scale-100');
        document.body.style.overflow = 'hidden';
      }, 10);
    } else {
      setPopupAnimationClasses('opacity-0 scale-95');
      document.body.style.overflow = 'unset';
      timer = setTimeout(() => {
        setMounted(false);
      }, 300);
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return (
    <div className={`fixed inset-0 z-[999] flex items-center justify-center transform transition-all duration-300 ${popupAnimationClasses}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Popup */}
      <div className="relative bg-white rounded-lg p-6 max-w-lg w-full mx-4">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            {image && (
              <Image
                src={image}
                alt={title}
                width={200}
                height={200}
                className="rounded-lg"
              />
            )}
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-bold font-['Calibri'] mb-4">{title}</h2>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
} 
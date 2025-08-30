"use client";

import { Star } from "lucide-react";
import { useMemo } from "react";

export default function SocialProofBar() {
    const scrollToReviews = () => {
    const reviewsSection = document.querySelector('[data-section="customer-reviews"]');
    if (reviewsSection) {
      reviewsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate 3 random letters (once per render)
  const randomLetters = useMemo(() => {
    const letters = "ABCDEFGHKLMNOPRSTUVW";
    return Array.from({ length: 3 }, () =>
      letters.charAt(Math.floor(Math.random() * letters.length))
    );
  }, []);

  // Generate a random number
  const randomNumber = useMemo(() => {
    return Math.floor(Math.random() * 146) + 5;
  }, []); 

  return (
    <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all">
      <button
        onClick={scrollToReviews}
        className="w-full cursor-pointer"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex -space-x-1">
              {randomLetters.map((letter, i) => (
                <div key={i} className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{letter}</span>
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-gray-600 text-left">
              You're viewing with {randomNumber} others right now!
            </span>
          </div>

          <div className="flex flex-col justify-center gap-2 items-end">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-bold">4.8</span>
            </div>
            <span className="text-xs text-gray-500 hover:text-blue-600 text-right">
              Click to see reviews
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
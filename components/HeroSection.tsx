
import React from 'react';

interface HeroSectionProps {
  onStartJourneyClick: () => void;
  onExploreServicesClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartJourneyClick, onExploreServicesClick }) => {
  return (
    <section className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white -z-10"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 sm:pt-32 sm:pb-36 lg:pt-40 lg:pb-44">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0A2540] tracking-tight">
            Navigate Your Educational Journey with <span className="text-blue-600">Future</span> <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-yellow-400 text-transparent bg-clip-text">Compass</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Expert guidance for Class 10-12 students. Get personalized career counseling, entrance exam preparation, and make informed decisions about your future.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onStartJourneyClick} className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-transform hover:scale-105 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Start Your Journey
            </button>
            <button onClick={onExploreServicesClick} className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-slate-700 bg-white rounded-lg shadow-md hover:bg-slate-100 transition-colors border border-slate-300">
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

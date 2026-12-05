import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#E8D5C5]/80 bg-[#FFFCF8]/80 backdrop-blur-sm mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <span className="font-serif text-xl font-semibold text-[#443B36]">
              MindWell <span className="text-[#C98268] italic">AI</span>
            </span>
            <p className="text-xs text-[#8C796B] leading-relaxed">
              An educational wellness-support tool exploring everyday habits and
              mental wellbeing. Not a medical diagnostic service.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-sm text-[#8C796B]">
            <Link to="/" className="hover:text-[#443B36] transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-[#443B36] transition-colors">
              About
            </Link>
            <Link to="/assessment" className="hover:text-[#443B36] transition-colors">
              Assessment
            </Link>
            <Link to="/wellness" className="hover:text-[#443B36] transition-colors">
              Wellness
            </Link>
            <Link to="/dashboard" className="hover:text-[#443B36] transition-colors">
              Saved History
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

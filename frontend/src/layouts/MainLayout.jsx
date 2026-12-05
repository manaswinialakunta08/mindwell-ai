import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#F5EFE6] text-[#443B36]">
      {/* Soft warm organic backdrop halos */}
      <div
        className="pointer-events-none fixed -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#E8D5C5]/45 blur-3xl z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[#A9AA91]/20 blur-3xl z-0"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}

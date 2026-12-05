import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/assessment', label: 'Assessment' },
  { to: '/wellness', label: 'Wellness' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D5C5]/70 bg-[#F5EFE6]/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Clean Brand Wordmark */}
        <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
          <div className="w-9 h-9 rounded-full bg-[#E8D5C5] flex items-center justify-center">
            <span className="font-serif italic text-lg font-semibold text-[#C98268]">
              M
            </span>
          </div>
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#443B36]">
            MindWell <span className="text-[#C98268] italic">AI</span>
          </span>
        </Link>

        {/* Minimal Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E8D5C5]/75 text-[#443B36]'
                    : 'text-[#8C796B] hover:text-[#443B36]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Prominent Start Assessment CTA */}
        <div className="hidden md:flex items-center">
          <Link
            to="/assessment"
            className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] hover:bg-[#B26C52] shadow-terra transition-colors"
          >
            Start Assessment
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-full border border-[#E8D5C5] bg-[#FFFCF8] text-[#443B36]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8D5C5] bg-[#FFFCF8]/95 backdrop-blur-md px-4 py-4 space-y-2">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-2xl text-sm font-medium ${
                  isActive
                    ? 'bg-[#E8D5C5]/75 text-[#443B36]'
                    : 'text-[#8C796B] hover:text-[#443B36]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/assessment"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-5 py-3 rounded-full text-sm font-medium bg-[#C98268] text-[#FFFCF8] mt-2"
          >
            Start Assessment
          </Link>
        </div>
      )}
    </header>
  );
}

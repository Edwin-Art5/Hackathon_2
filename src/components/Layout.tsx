import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Home, Library, Play } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/decks', icon: Library, label: 'Decks' },
    { path: '/demo', icon: Play, label: 'Demo' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <Brain className="h-8 w-8 text-blue-600 group-hover:text-blue-700 transition-colors duration-200" />
                <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 scale-0 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors duration-200">
                AI Study Buddy
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex space-x-1">
              {navItems.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    isActive(path)
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600">
            <p className="text-sm">
              © 2025 AI Study Buddy. Transform your notes into interactive flashcards.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
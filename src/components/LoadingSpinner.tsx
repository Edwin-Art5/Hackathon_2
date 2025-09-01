import React from 'react';
import { Brain } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-12">
      <div className="relative">
        <Brain className="h-12 w-12 text-blue-600 animate-pulse" />
        <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 animate-ping" />
      </div>
      <p className="text-slate-600 font-medium">{message}</p>
    </div>
  );
}
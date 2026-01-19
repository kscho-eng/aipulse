
import React from 'react';
import { AI_PLATFORMS } from '../constants';
import { AIPlatform } from '../types';

interface BodySidebarProps {
  selectedPlatformId: string | null;
  onSelectPlatform: (platform: AIPlatform) => void;
}

const BodySidebar: React.FC<BodySidebarProps> = ({ 
  selectedPlatformId, 
  onSelectPlatform 
}) => {
  return (
    <aside className="w-80 border-r border-gray-200 h-screen overflow-hidden bg-white flex flex-col">
      <div className="p-6 border-b border-gray-100 bg-black text-white shrink-0">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI Pulse Hub
        </h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">Model Innovation Tracking</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2 scroll-smooth bg-gray-50/30">
        <div className="px-2 mb-4">
          <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Platforms</h2>
        </div>
        {AI_PLATFORMS.map((platform) => (
          <button
            key={platform.id}
            onClick={() => onSelectPlatform(platform)}
            className={`w-full text-left p-3 rounded-lg transition-all border ${
              selectedPlatformId === platform.id 
                ? 'bg-white border-blue-500 shadow-md transform scale-[1.02]' 
                : 'border-transparent hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                <img src={platform.logo} alt={platform.name} className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all" />
              </div>
              <div className="min-w-0">
                <h3 className={`font-bold text-sm truncate ${selectedPlatformId === platform.id ? 'text-black' : 'text-gray-600'}`}>
                  {platform.name}
                </h3>
                <p className="text-[10px] text-gray-400 truncate">{platform.provider}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default BodySidebar;

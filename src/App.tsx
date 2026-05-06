/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const LOCATIONS = [
  {
    id: 'detroit',
    name: 'Detroit',
    // Generous hitboxes to cover the text and pin in the image
    style: { top: '40%', left: '12%', width: '15%', height: '10%' },
    info: 'A major port city, famously known as the historical center of the American automobile industry.',
    industries: ['Automotive', 'Manufacturing', 'Technology']
  },
  {
    id: 'new-orleans',
    name: 'New Orleans',
    style: { top: '48%', left: '5%', width: '18%', height: '10%' },
    info: 'Renowned for its vibrant music, Creole cuisine, and unique cultural heritage.',
    industries: ['Tourism', 'Energy', 'Maritime']
  },
  {
    id: 'brooklyn',
    name: 'Brooklyn',
    style: { top: '44%', left: '26%', width: '15%', height: '10%' },
    info: 'A bustling and creative borough with a defining skyline and diverse artistic community.',
    industries: ['Technology', 'Creative Arts', 'Finance']
  },
  {
    id: 'montevideo',
    name: 'Montevideo',
    style: { top: '53%', left: '31%', width: '18%', height: '10%' },
    info: 'The vibrant, cosmopolitan capital and financial center of Uruguay.',
    industries: ['Agriculture', 'Fintech', 'Software']
  },
  {
    id: 'riyadh',
    name: 'Riyadh',
    style: { top: '45%', left: '52%', width: '20%', height: '10%' },
    info: 'The heart and rapidly expanding global business capital of Saudi Arabia.',
    industries: ['Energy', 'Finance', 'Real Estate']
  }
];

export default function App() {
  const [hoveredLoc, setHoveredLoc] = useState<typeof LOCATIONS[0] | null>(null);
  const [selectedLoc, setSelectedLoc] = useState<typeof LOCATIONS[0] | null>(null);

  const displayLoc = selectedLoc || hoveredLoc;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden w-full relative font-sans text-gray-900">
      
      {/* Dynamic Header */}
      <div className="absolute top-8 left-0 w-full text-center z-10 pointer-events-none">
        <motion.h1 
          key={displayLoc ? displayLoc.id : 'default'}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-tight mb-2"
        >
          {displayLoc ? displayLoc.name : "Global Footprint"}
        </motion.h1>
        <motion.p 
          key={(displayLoc ? displayLoc.id : 'default') + '-info'}
          className="text-gray-500 text-sm max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {displayLoc ? displayLoc.info : "Select a location on the map to view details."}
        </motion.p>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-12 relative h-full flex items-center justify-center">
        <div className="relative inline-block w-full overflow-hidden rounded-xl border border-transparent">
          
          {/* Map Click Interceptor for closing panel */}
          <div 
            className="absolute inset-0 z-10 cursor-default" 
            onClick={() => setSelectedLoc(null)}
            aria-label="Close panel"
            role="button"
            tabIndex={0}
          />

          {/* Map Image */}
          <img
            alt="World Map showing locations"
            className="w-full h-auto object-contain block select-none pointer-events-none"
            src="https://lh3.googleusercontent.com/aida/ADBb0uigQeVjbhNbOzwjsvRqfNqIIzKwaTukrl0dWCQ1jc0debdRJEKXAipLKe7rlo9KaJgUSeDUSVKoP9zhPaVspXOr5_lK48bjqDFL4JXboQ--g7kEbzkZScg7vmUcb-YchejGhxTTvvulduCOoPJCSzAA6c9RvpvawBwVzXn32qla4k11G_1jbeNo1s2VFrvo74kS2D19TxeWaDio5x09NV-9GoSVL_GNbRYKl4jwKyxQp3N5RgC931qs_3vKNf-MtdJr5OL4t6v3wtc"
            style={{
              filter: "grayscale(1) contrast(1.5)",
            }}
          />

          {/* Interactive Hotspots */}
          {LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedLoc(loc);
              }}
              onMouseEnter={() => setHoveredLoc(loc)}
              onMouseLeave={() => setHoveredLoc(null)}
              className="absolute group focus:outline-none focus:ring-2 focus:ring-black/20 rounded flex items-center justify-center transition-all cursor-pointer z-20"
              style={{ ...loc.style }}
              aria-label={`View details for ${loc.name}`}
            >
              {/* Subtle hover feedback box mapping over the text/pin area */}
              <span 
                className={`absolute inset-0 bg-transparent rounded-lg transition-all duration-300 transform group-hover:scale-110 group-hover:bg-black/5 group-hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)] group-hover:backdrop-blur-[1px] border border-transparent group-hover:border-black/10 ${selectedLoc?.id === loc.id ? 'scale-110 bg-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.15)] backdrop-blur-[1px] border-black/10' : ''}`} 
              />
            </button>
          ))}

          {/* Slide-in Side Panel */}
          <AnimatePresence>
            {selectedLoc && (
              <motion.div
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-0 right-0 h-full w-72 md:w-80 bg-white/95 backdrop-blur-md shadow-[-4px_0_24px_rgba(0,0,0,0.05)] border-l border-gray-100 p-6 sm:p-8 z-30 flex flex-col"
              >
                <button 
                  onClick={() => setSelectedLoc(null)} 
                  className="absolute p-2 top-4 right-4 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
                
                <h2 className="text-2xl font-bold mb-2 pr-6">{selectedLoc.name}</h2>
                <div className="w-10 h-1 bg-black mb-6" />
                
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {selectedLoc.info}
                </p>
                
                <div className="mt-auto">
                  <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">Key Industries</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedLoc.industries?.map(ind => (
                      <span 
                        key={ind} 
                        className="px-3 py-1 text-xs font-medium bg-black text-white rounded-full"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

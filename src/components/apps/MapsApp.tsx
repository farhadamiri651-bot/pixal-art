import React, { useEffect, useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export const MapsApp: React.FC = () => {
  if (!hasValidKey) {
    return (
      <div className="p-8 text-white text-center flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl font-bold mb-4">Google Maps Key Required</h2>
        <p className="text-sm opacity-60 mb-6 max-w-xs leading-relaxed">
          To use the Maps app, please add your <strong>GOOGLE_MAPS_PLATFORM_KEY</strong> in the Secrets panel.
        </p>
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-left w-full space-y-3">
          <div className="flex items-start gap-3">
             <div className="w-5 h-5 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">1</div>
             <p className="text-[10px]">Open Settings (Gear icon, top-right)</p>
          </div>
          <div className="flex items-start gap-3">
             <div className="w-5 h-5 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">2</div>
             <p className="text-[10px]">Go to Secrets, add <strong>GOOGLE_MAPS_PLATFORM_KEY</strong></p>
          </div>
          <div className="flex items-start gap-3">
             <div className="w-5 h-5 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">3</div>
             <p className="text-[10px]">Paste your key from Google Cloud Console</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={{ lat: 37.42, lng: -122.08 }}
          defaultZoom={12}
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
          colorScheme="DARK"
        >
          <AdvancedMarker position={{ lat: 37.42, lng: -122.08 }}>
            <Pin background="#4285F4" glyphColor="#fff" />
          </AdvancedMarker>
        </Map>
      </APIProvider>
      
      {/* Search Overlay */}
      <div className="absolute top-4 left-4 right-4 bg-slate-900 shadow-xl border border-white/10 rounded-2xl h-12 flex items-center px-4 gap-3">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        <input 
          placeholder="Search locations..."
          className="bg-transparent text-white text-sm outline-none flex-1 placeholder:text-white/20"
        />
      </div>
    </div>
  );
};

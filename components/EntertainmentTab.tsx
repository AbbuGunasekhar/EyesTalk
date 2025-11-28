import React from 'react';

const EntertainmentTab: React.FC = () => {
  // A curated list of neutral/positive shorts IDs for demo purposes
  // In a real app, this would come from an API
  const shortsIds = [
    "pWb31t3NnI4", // Nature
    "t8k71Q3P7vg", // Scenery
    "1i7p0vY6FjE", // Relaxing
    "ShortsVideoID4" 
  ];

  return (
    <div className="h-full bg-black flex flex-col">
      <div className="flex-none p-4 bg-gray-900 z-10">
        <h2 className="text-white text-xl font-bold text-center">Shorts Feed</h2>
      </div>
      
      {/* Scroll Snap Container mimicking TikTok/Shorts UI */}
      <div className="flex-1 overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black">
        {shortsIds.map((id, index) => (
          <div key={index} className="w-full h-full snap-start snap-always relative flex items-center justify-center bg-gray-900 border-b border-gray-800">
             <iframe
                className="w-full h-full md:max-w-sm aspect-[9/16]"
                src={`https://www.youtube.com/embed/${id}?autoplay=0&controls=1&rel=0&loop=1`}
                title="YouTube Short"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
          </div>
        ))}
        
        {/* Fallback/End of Feed */}
        <div className="w-full h-64 snap-start flex items-center justify-center text-gray-500">
            <p>End of feed</p>
        </div>
      </div>
    </div>
  );
};

export default EntertainmentTab;
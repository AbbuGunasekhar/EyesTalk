import React, { useState } from 'react';
import { Utensils, GlassWater, DoorOpen, Film, HeartHandshake, Bath } from 'lucide-react';
import { CommunicationOption, UserProfile } from '../types';
import { generateSpeech } from '../services/geminiService';
import { sendToTelegram } from '../services/telegramService';

interface HomeTabProps {
  userProfile: UserProfile;
}

const HomeTab: React.FC<HomeTabProps> = ({ userProfile }) => {
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const options = [
    { id: CommunicationOption.FOOD, icon: Utensils, color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300' },
    { id: CommunicationOption.WATER, icon: GlassWater, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300' },
    { id: CommunicationOption.OUTING, icon: DoorOpen, color: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300' },
    { id: CommunicationOption.ENTERTAINMENT, icon: Film, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300' },
    { id: CommunicationOption.ASSISTANCE, icon: HeartHandshake, color: 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300' },
    { id: CommunicationOption.WASHROOM, icon: Bath, color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-300' },
  ];

  const handleAction = (optionId: string) => {
    setActiveAction(optionId);
    
    // 1. Immediate Speech (No await)
    generateSpeech(optionId);

    // 2. Send to Telegram in background
    if (userProfile.telegramBotToken && userProfile.telegramChatId) {
      const telegramMessage = `URGENT ALERT\nPatient: ${userProfile.name}\nNeed: ${optionId}\nBlood Group: ${userProfile.bloodGroup}`;
      sendToTelegram(userProfile.telegramBotToken, userProfile.telegramChatId, telegramMessage)
        .catch(err => console.error("Telegram fail", err));
    }

    // Reset active state
    setTimeout(() => setActiveAction(null), 600);
  };

  return (
    <div className="p-4 min-h-full flex flex-col">
      <div className="grid grid-cols-1 gap-6 pb-20">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleAction(option.id)}
            className={`
              group relative flex items-center p-6 rounded-3xl shadow-lg border border-transparent
              transform transition-all duration-300 ease-out w-full
              ${option.color}
              ${activeAction === option.id 
                ? 'scale-105 ring-4 ring-brand-500 z-20 shadow-xl translate-x-2' 
                : 'hover:scale-[1.02] hover:shadow-xl'}
            `}
          >
            <div className={`
              p-4 rounded-full bg-white/30 backdrop-blur-sm mr-6 transition-transform duration-300
              ${activeAction === option.id ? 'scale-125 rotate-12' : 'group-hover:scale-110'}
            `}>
              <option.icon size={32} strokeWidth={2.5} />
            </div>
            
            <span className="text-3xl font-black tracking-wide">{option.id}</span>
            
            {/* Active Indicator */}
            {activeAction === option.id && (
              <div className="absolute right-6 w-4 h-4 bg-brand-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(14,165,233,0.8)]"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeTab;
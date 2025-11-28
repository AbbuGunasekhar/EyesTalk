import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import HomeTab from './components/HomeTab';
import EntertainmentTab from './components/EntertainmentTab';
import ProfileTab from './components/ProfileTab';
import BottomNav from './components/BottomNav';
import { Tab, UserProfile } from './types';

const DEFAULT_PROFILE: UserProfile = {
  name: 'EyesTalk patient',
  bio: 'I communicate using EyesTalk.',
  telegramBotToken: '',
  telegramChatId: '',
  bloodGroup: 'B+ve'
};

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('eyesTalk_profile');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem('eyesTalk_profile', JSON.stringify(newProfile));
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.HOME:
        return <HomeTab userProfile={userProfile} />;
      case Tab.ENTERTAINMENT:
        return <EntertainmentTab />;
      case Tab.PROFILE:
        return <ProfileTab profile={userProfile} onUpdate={handleUpdateProfile} />;
      default:
        return <HomeTab userProfile={userProfile} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {renderContent()}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
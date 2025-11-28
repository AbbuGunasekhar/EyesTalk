import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Save, User, Activity, Droplet } from 'lucide-react';

interface ProfileTabProps {
  profile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
}

const ProfileTab: React.FC<ProfileTabProps> = ({ profile, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isDirty, setIsDirty] = useState(false);

  const handleChange = (field: keyof UserProfile, value: string) => {
    setFormData({ ...formData, [field]: value });
    setIsDirty(true);
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsDirty(false);
  };

  return (
    <div className="max-w-md mx-auto p-6 h-full flex flex-col items-center justify-center">
      
      <div className="w-full bg-white dark:bg-gray-900 rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 relative">
        
        {/* Decorative Header Background */}
        <div className="h-32 bg-gradient-to-r from-brand-500 to-brand-600"></div>

        <div className="px-8 pb-8">
            {/* Avatar - Negative Margin to pull it up */}
            <div className="relative -mt-16 mb-6 flex justify-center">
                <div className="w-32 h-32 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-6xl shadow-xl border-4 border-white dark:border-gray-800 z-10">
                🧑‍🦽
                </div>
            </div>

            <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Patient Profile</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">EyesTalk User ID: #8821</p>
            </div>

            {/* Read-Only looking Fields (Editable but styled cleanly) */}
            <div className="space-y-6">
                
                {/* Name Field */}
                <div className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 transition-all hover:bg-gray-100 dark:hover:bg-gray-800">
                    <div className="flex items-center space-x-3 mb-1">
                        <div className="p-1.5 bg-brand-100 dark:bg-brand-900/30 text-brand-600 rounded-lg">
                            <User size={16} />
                        </div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Patient Name</span>
                    </div>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full bg-transparent text-xl font-bold text-gray-900 dark:text-gray-100 outline-none placeholder-gray-300"
                    />
                </div>

                {/* Blood Group Field */}
                <div className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 transition-all hover:bg-gray-100 dark:hover:bg-gray-800">
                    <div className="flex items-center space-x-3 mb-1">
                        <div className="p-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-lg">
                            <Droplet size={16} />
                        </div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Blood Group</span>
                    </div>
                    <input
                        type="text"
                        value={formData.bloodGroup}
                        onChange={(e) => handleChange('bloodGroup', e.target.value)}
                        className="w-full bg-transparent text-xl font-bold text-gray-900 dark:text-gray-100 outline-none placeholder-gray-300"
                    />
                </div>
            </div>

            {/* Save Button */}
            <div className="mt-8">
                <button
                onClick={handleSave}
                disabled={!isDirty}
                className={`
                    w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center space-x-2 transition-all duration-300
                    ${isDirty 
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:scale-[1.02]' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-300 dark:text-gray-600 cursor-default'}
                `}
                >
                <Save size={20} />
                <span>{isDirty ? 'Update Details' : 'Details Saved'}</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileTab;
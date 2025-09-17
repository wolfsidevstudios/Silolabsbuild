
import React from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '../services/supabase';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const userAvatar = user.user_metadata?.avatar_url;
  const userName = user.user_metadata?.full_name || user.email;

  return (
    <header className="sticky top-0 z-50 w-full">
        <div className="flex items-center justify-between p-4 bg-gray-900/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg">
            <div className="text-2xl font-bold tracking-wider">
                Code Pilot <span className="text-cyan-400">AI</span>
            </div>
            <div className="flex items-center space-x-4">
                {userAvatar && (
                    <img
                        src={userAvatar}
                        alt={userName || 'User Avatar'}
                        className="w-10 h-10 rounded-full border-2 border-cyan-400/50"
                    />
                )}
                <span className="hidden sm:block font-medium">{userName}</span>
                <button
                    onClick={handleSignOut}
                    className="px-4 py-2 text-sm font-semibold text-white bg-white/5 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
                >
                    Sign Out
                </button>
            </div>
        </div>
    </header>
  );
};

export default Header;

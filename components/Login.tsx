
import React from 'react';
import { supabase } from '../services/supabase';
import { GithubIcon } from './icons/GithubIcon';

const Login: React.FC = () => {
  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
    });
    if (error) {
      console.error('Error logging in:', error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-cyan-500/10">
        <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Code Pilot <span className="text-cyan-400">AI</span>
            </h1>
            <p className="mt-4 text-gray-400">
                Your AI partner for coding. Connect your GitHub to start managing your repositories.
            </p>
        </div>
        <button
          onClick={handleLogin}
          className="group w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-black/50 hover:bg-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          <GithubIcon className="w-6 h-6 mr-3 text-white transition-colors group-hover:text-cyan-300" />
          Connect with GitHub
        </button>
      </div>
    </div>
  );
};

export default Login;

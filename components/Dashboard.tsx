
import React, { useState, useEffect, useCallback } from 'react';
import { Session } from '@supabase/supabase-js';
import { GitHubRepo } from '../types';
import Header from './Header';
import RepoList from './RepoList';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface DashboardProps {
  session: Session;
}

const Dashboard: React.FC<DashboardProps> = ({ session }) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRepos = useCallback(async () => {
    if (!session.provider_token) {
      setError('GitHub provider token not found. Please re-login.');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://api.github.com/user/repos?sort=updated&per_page=100', {
        headers: {
          Authorization: `token ${session.provider_token}`,
        },
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch repositories: ${response.statusText}`);
      }
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setLoading(false);
    }
  }, [session.provider_token]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  return (
    <div className="w-full">
      <Header user={session.user} />
      <main className="mt-8">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold tracking-tight">Your Repositories</h2>
            <button className="px-4 py-2 text-sm font-semibold text-black bg-cyan-400 rounded-md hover:bg-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-cyan-400">
                + New Repository
            </button>
        </div>
        {loading && (
          <div className="flex justify-center items-center py-20">
            <SpinnerIcon className="w-10 h-10 text-cyan-400" />
          </div>
        )}
        {error && (
            <div className="bg-red-900/50 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg text-center">
                <p><strong>Error:</strong> {error}</p>
            </div>
        )}
        {!loading && !error && <RepoList repos={repos} />}
      </main>
    </div>
  );
};

export default Dashboard;

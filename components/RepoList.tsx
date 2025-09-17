
import React from 'react';
import { GitHubRepo } from '../types';

interface RepoListProps {
  repos: GitHubRepo[];
}

const RepoCard: React.FC<{ repo: GitHubRepo }> = ({ repo }) => {
    const languageColor = repo.language ? 'bg-cyan-400' : 'bg-gray-500';

    return (
      <div className="group relative flex flex-col h-full bg-gray-900/30 backdrop-blur-lg border border-white/10 rounded-xl p-6 transition-all duration-300 hover:border-cyan-400/50 hover:scale-[1.02] shadow-md hover:shadow-cyan-500/10">
        <div className="flex-grow">
          <div className="flex items-center justify-between">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
              {repo.name}
            </a>
            <span className="px-2 py-1 text-xs font-semibold text-gray-300 border border-gray-600 rounded-full">
              {repo.private ? 'Private' : 'Public'}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-400 h-10 overflow-hidden">
            {repo.description || 'No description provided.'}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center">
            {repo.language && (
                <>
                <span className={`w-3 h-3 rounded-full mr-2 ${languageColor}`}></span>
                <span>{repo.language}</span>
                </>
            )}
          </div>
          <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
        </div>
         <div className="mt-4 border-t border-white/10 pt-4 flex justify-end">
            <button className="px-4 py-2 text-sm font-semibold text-cyan-300 bg-cyan-900/50 rounded-md hover:bg-cyan-800/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-400">
                Chat with Pilot
            </button>
        </div>
      </div>
    );
};


const RepoList: React.FC<RepoListProps> = ({ repos }) => {
  if (repos.length === 0) {
    return (
        <div className="text-center py-20 bg-gray-900/30 backdrop-blur-lg border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold">No Repositories Found</h3>
            <p className="text-gray-400 mt-2">You don't have any repositories, or we couldn't fetch them.</p>
        </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
};

export default RepoList;

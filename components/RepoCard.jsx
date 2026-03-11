import { Star, GitFork, Circle, ExternalLink, Calendar } from "lucide-react";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

function formatNumber(num) {
  if (num >= 1000) return (num / 1000).toFixed(1) + "k";
  return num;
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr);
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export default function RepoCard({ repo }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-indigo-500/50 hover:bg-gray-800/50 transition-all duration-200 group flex flex-col gap-3">

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={repo.owner.avatar_url}
            alt={repo.owner.login}
            className="w-6 h-6 rounded-full flex-shrink-0"
          />
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm truncate transition"
          >{repo.full_name}</a>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-indigo-400 transition flex-shrink-0"
        ><ExternalLink className="w-4 h-4" /></a>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 min-h-[2.5rem]">
        {repo.description || "No description provided."}
      </p>

      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="bg-indigo-500/10 text-indigo-400 text-xs px-2 py-0.5 rounded-full border border-indigo-500/20"
            >
              {topic}
            </span>
          ))}
          {repo.topics.length > 4 && (
            <span className="text-gray-600 text-xs px-1">
              +{repo.topics.length - 4} more
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-800">
        <div className="flex items-center gap-4">
          {repo.language && (
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Circle
                className="w-3 h-3"
                fill={LANGUAGE_COLORS[repo.language] || "#888"}
                color={LANGUAGE_COLORS[repo.language] || "#888"}
              />
              {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Star className="w-3 h-3 text-yellow-500" />
            {formatNumber(repo.stargazers_count)}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <GitFork className="w-3 h-3 text-gray-500" />
            {formatNumber(repo.forks_count)}
          </span>
        </div>
        <span className="flex items-center gap-1 text-xs text-gray-600">
          <Calendar className="w-3 h-3" />
          {timeAgo(repo.updated_at)}
        </span>
      </div>

    </div>
  );
}

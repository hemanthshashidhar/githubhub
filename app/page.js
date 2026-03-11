import { getTrendingRepos, getCommunityRepos } from "@/lib/github";
import RepoCard from "@/components/RepoCard";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";
import {
  TrendingUp, Shield, Globe, Brain,
  Server, Smartphone, Coins, Gamepad2, GitPullRequest, ArrowRight
} from "lucide-react";

const COMMUNITIES = [
  { key: "cybersecurity", label: "Cybersecurity", icon: Shield, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
  { key: "webdev", label: "Web Dev", icon: Globe, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { key: "ai_ml", label: "AI / ML", icon: Brain, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { key: "devops", label: "DevOps", icon: Server, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
  { key: "mobile", label: "Mobile", icon: Smartphone, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { key: "blockchain", label: "Blockchain", icon: Coins, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { key: "gamedev", label: "Game Dev", icon: Gamepad2, color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/20" },
  { key: "opensource", label: "Open Source", icon: GitPullRequest, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
];

function StarCount({ count }) {
  const formatted = count >= 1000 ? (count / 1000).toFixed(1) + "k" : count;
  return (
    <span className="flex items-center gap-1 text-yellow-500 text-xs flex-shrink-0">
      ⭐ {formatted}
    </span>
  );
}

function RepoRow({ repo, color }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start justify-between gap-3 group"
    >
      <div className="min-w-0">
        <p className={"text-sm font-medium truncate group-hover:opacity-80 transition " + color}>
          {repo.full_name}
        </p>
        <p className="text-gray-500 text-xs truncate mt-0.5">
          {repo.description || "No description"}
        </p>
      </div>
      <StarCount count={repo.stargazers_count} />
    </a>
  );
}

async function CommunityPreview({ community }) {
  const { key, label, icon: Icon, color, bg, border } = community;
  let repos = [];

  try {
    const data = await getCommunityRepos(key);
    repos = data.items.slice(0, 3);
  } catch (e) {
    console.error("Failed to fetch " + key + ":", e.message);
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={"p-2.5 rounded-xl border " + bg + " " + border}>
            <Icon className={"w-5 h-5 " + color} />
          </div>
          <h3 className="text-white font-semibold text-lg">{label}</h3>
        </div>
        <Link
          href={"/search?community=" + key}
          className={"flex items-center gap-1 text-sm font-medium transition hover:opacity-80 " + color}
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {repos.length > 0 ? (
        <div className="flex flex-col gap-3">
          {repos.map((repo) => (
            <RepoRow key={repo.id} repo={repo} color={color} />
          ))}
        </div>
      ) : (
        <div className="text-gray-600 text-sm text-center py-4">
          Could not load repos
        </div>
      )}

      <Link
        href={"/search?community=" + key}
        className={"mt-auto rounded-xl py-2.5 text-center text-sm font-medium transition hover:opacity-80 border " + bg + " " + border + " " + color}
      >
        Explore {label} repos →
      </Link>
    </div>
  );
}

export default async function HomePage() {
  let trendingRepos = [];

  try {
    const data = await getTrendingRepos("", "weekly");
    trendingRepos = data.items.slice(0, 6);
  } catch (e) {
    console.error("Failed to fetch trending:", e.message);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm px-4 py-1.5 rounded-full mb-6">
          <TrendingUp className="w-4 h-4" />
          Discover what developers are building
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
          Find GitHub Repos
          <span className="block text-indigo-400">by Community</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Explore trending repositories, discover projects by niche, and find
          repos related to your interests — all in one place.
        </p>

        <div className="max-w-2xl mx-auto">
          <SearchBar />
        </div>
      </div>

      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-white font-bold text-2xl">Browse by Community</h2>
          <p className="text-gray-500 text-sm">Live repos from each category</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMMUNITIES.map((community) => (
            <CommunityPreview key={community.key} community={community} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            <h2 className="text-white font-bold text-2xl">Trending This Week</h2>
          </div>
          <Link
            href="/search?q=stars:>1000"
            className="text-indigo-400 hover:text-indigo-300 text-sm transition"
          >
            View all →
          </Link>
        </div>

        {trendingRepos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-600">
            Failed to load trending repos. Check your API token.
          </div>
        )}
      </section>

    </div>
  );
}

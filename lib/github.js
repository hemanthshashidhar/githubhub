import axios from "axios";

const github = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github.v3+json",
  },
});

// Search repos by query + filters
export async function searchRepos(query, options = {}) {
  const {
    language = "",
    sort = "stars",
    order = "desc",
    per_page = 30,
    page = 1,
  } = options;

  let q = query;
  if (language) q += `+language:${language}`;

  const res = await github.get("/search/repositories", {
    params: { q, sort, order, per_page, page },
  });

  return res.data;
}

// Get trending repos (created in last 7 days, sorted by stars)
export async function getTrendingRepos(language = "", period = "weekly") {
  const date = new Date();
  if (period === "weekly") date.setDate(date.getDate() - 7);
  if (period === "monthly") date.setMonth(date.getMonth() - 1);
  if (period === "daily") date.setDate(date.getDate() - 1);

  const dateStr = date.toISOString().split("T")[0];
  let q = `created:>${dateStr}`;
  if (language) q += `+language:${language}`;

  const res = await github.get("/search/repositories", {
    params: { q, sort: "stars", order: "desc", per_page: 30 },
  });

  return res.data;
}

// Get single repo details
export async function getRepoDetails(owner, repo) {
  const res = await github.get(`/repos/${owner}/${repo}`);
  return res.data;
}

// Get related repos based on topics
export async function getRelatedRepos(topics = [], excludeRepo = "") {
  if (!topics.length) return [];
  const topicQuery = topics.slice(0, 3).join("+");
  const q = `topic:${topicQuery}`;

  const res = await github.get("/search/repositories", {
    params: { q, sort: "stars", order: "desc", per_page: 6 },
  });

  return res.data.items.filter((r) => r.full_name !== excludeRepo);
}

// Get repos by community/category
export const COMMUNITIES = {
  cybersecurity: "topic:security+topic:cybersecurity",
  webdev: "topic:web+topic:frontend+topic:react",
  ai_ml: "topic:machine-learning+topic:ai+topic:deep-learning",
  devops: "topic:devops+topic:docker+topic:kubernetes",
  mobile: "topic:android+topic:ios+topic:flutter",
  blockchain: "topic:blockchain+topic:web3+topic:solidity",
  gamedev: "topic:gamedev+topic:unity+topic:game",
  opensource: "topic:hacktoberfest+topic:good-first-issue",
};

export async function getCommunityRepos(communityKey, page = 1) {
  const query = COMMUNITIES[communityKey];
  if (!query) return null;

  const res = await github.get("/search/repositories", {
    params: {
      q: query,
      sort: "stars",
      order: "desc",
      per_page: 30,
      page,
    },
  });

  return res.data;
}

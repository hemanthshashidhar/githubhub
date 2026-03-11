import { NextResponse } from "next/server";
import { searchRepos, getCommunityRepos } from "@/lib/github";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  const community = searchParams.get("community");
  const language = searchParams.get("language") || "";
  const sort = searchParams.get("sort") || "stars";
  const page = parseInt(searchParams.get("page") || "1");

  try {
    let data;

    if (community) {
      data = await getCommunityRepos(community, page);
    } else if (q) {
      data = await searchRepos(q, { language, sort, page });
    } else {
      return NextResponse.json({ error: "No query provided" }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("API error:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export interface GitHubUser {
    login: string;
    name: string | null;
    bio: string | null;
    avatar_url: string;
    html_url: string;
    public_repos: number;
    followers: number;
    following: number;
    location: string | null;
    blog: string | null;
    company: string | null;
}

export interface GitHubRepo {
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    topics: string[];
    fork: boolean;
}

export interface GitHubData {
    user: GitHubUser;
    repos: GitHubRepo[];
    topLanguages: string[];
    totalStars: number;
}

export async function fetchGitHubData(username: string): Promise<GitHubData> {
    const headers: HeadersInit = {
        Accept: "application/vnd.github.v3+json",
    };

    // Fetch user profile
    const userRes = await fetch(`https://api.github.com/users/${username}`, { headers });
    if (!userRes.ok) {
        throw new Error(
            userRes.status === 404
                ? `GitHub user "${username}" not found.`
                : `GitHub API error: ${userRes.status}`
        );
    }
    const user: GitHubUser = await userRes.json();

    // Fetch repos (up to 100, sorted by stars)
    const reposRes = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=stars&direction=desc`,
        { headers }
    );
    if (!reposRes.ok) throw new Error("Failed to fetch repositories.");
    const allRepos: GitHubRepo[] = await reposRes.json();

    // Filter out forks, pick top 8
    const repos = allRepos.filter((r) => !r.fork).slice(0, 8);

    // Aggregate languages
    const langMap: Record<string, number> = {};
    allRepos.forEach((r) => {
        if (r.language) langMap[r.language] = (langMap[r.language] || 0) + r.stargazers_count + 1;
    });
    const topLanguages = Object.entries(langMap)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([lang]) => lang);

    const totalStars = allRepos.reduce((sum, r) => sum + r.stargazers_count, 0);

    return { user, repos, topLanguages, totalStars };
}

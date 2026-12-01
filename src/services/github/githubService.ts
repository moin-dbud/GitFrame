import type { GitHubMetrics, GitHubContributionData } from '../../types/github';

interface GitHubRepoResponse {
  stargazers_count?: number;
  fork?: boolean;
}

interface ExternalContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ExternalContributionResponse {
  total?: Record<string, number>;
  contributions?: ExternalContributionDay[];
}

interface GitHubSearchResponse {
  total_count?: number;
}

function normalizeGithubUsername(rawUsername: string): string {
  return rawUsername
    .trim()
    .replace(/^@+/, '')
    .replace(/^https?:\/\/github\.com\//i, '')
    .replace(/^github\.com\//i, '')
    .split('/')[0]
    .trim();
}

export async function fetchGitHubMetrics(
  rawUsername: string,
  signal?: AbortSignal
): Promise<GitHubMetrics> {
  const username = normalizeGithubUsername(rawUsername);
  if (!username) {
    throw new Error('Please enter a valid GitHub username.');
  }

  const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  });

  if (!userRes.ok) {
    if (userRes.status === 404) {
      throw new Error(`GitHub user "${username}" was not found.`);
    }
    if (userRes.status === 403) {
      throw new Error('GitHub API rate limit reached. Please try again later.');
    }
    throw new Error(`Failed to load GitHub profile (${userRes.status})`);
  }

  const userData = await userRes.json();

  let totalStars = 0;
  let contributedTo = userData.public_repos || 0;

  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }
    );

    if (reposRes.ok) {
      const reposData: GitHubRepoResponse[] = await reposRes.json();
      if (Array.isArray(reposData)) {
        totalStars = reposData.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
        contributedTo = reposData.filter((repo) => !repo.fork).length;
      }
    }
  } catch (err) {
    console.warn('Could not calculate GitHub stars and repository totals:', err);
  }

  let mergedPRs = 0;
  try {
    const issuesRes = await fetch(
      `https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr+is:merged&per_page=1`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }
    );

    if (issuesRes.ok) {
      const issuesData: GitHubSearchResponse = await issuesRes.json();
      mergedPRs = issuesData.total_count || 0;
    }
  } catch (err) {
    console.warn('Could not fetch merged pull request count:', err);
  }

  let totalCommits = 0;
  try {
    const commitsRes = await fetch(
      `https://api.github.com/search/commits?q=author:${encodeURIComponent(username)}`,
      {
        headers: {
          Accept: 'application/vnd.github.cloak-preview+json',
        },
        signal,
      }
    );

    if (commitsRes.ok) {
      const commitsData: GitHubSearchResponse = await commitsRes.json();
      totalCommits = commitsData.total_count || 0;
    }
  } catch (err) {
    console.warn('Could not fetch commit count:', err);
  }

  let contributionData: GitHubContributionData | null = null;
  let recentActivityLevels: number[] = [];
  let totalContributions = 0;
  let currentStreak = 0;
  let longestStreak = 0;

  try {
    const contribRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal }
    );

    if (contribRes.ok) {
      const contribJson: ExternalContributionResponse = await contribRes.json();
      const days = Array.isArray(contribJson.contributions) ? contribJson.contributions : [];

      if (days.length > 0) {
        const dailyCounts = days.map((day) => Number.isFinite(day.count) ? day.count : 0);
        const totalFromSource = typeof contribJson.total?.all === 'number'
          ? contribJson.total.all
          : contribJson.total?.lastYear ?? dailyCounts.reduce((acc, count) => acc + count, 0);

        totalContributions = Math.max(0, Number(totalFromSource) || 0);

        let runningStreak = 0;
        let maxStreak = 0;
        for (let i = 0; i < days.length; i++) {
          if (days[i].count > 0) {
            runningStreak += 1;
            maxStreak = Math.max(maxStreak, runningStreak);
          } else {
            runningStreak = 0;
          }
        }

        let current = 0;
        for (let i = days.length - 1; i >= 0; i--) {
          if (days[i].count > 0) {
            current += 1;
          } else if (i === days.length - 1) {
            continue;
          } else {
            break;
          }
        }

        currentStreak = current;
        longestStreak = maxStreak;

        const weeks: number[][] = [];
        let currentWeek: number[] = [];

        days.forEach((day, index) => {
          currentWeek.push(Number.isFinite(day.level) ? day.level : 0);
          if (currentWeek.length === 7 || index === days.length - 1) {
            while (currentWeek.length < 7) {
              currentWeek.push(0);
            }
            weeks.push(currentWeek);
            currentWeek = [];
          }
        });

        contributionData = {
          totalContributions,
          currentStreak,
          longestStreak,
          weeks: weeks.slice(-52),
        };

        recentActivityLevels = days.slice(-30).map((day) => {
          const value = Number(day.count) || 0;
          return Math.min(24, Math.max(2, value * 3 + 2));
        });
      }
    }
  } catch (err) {
    console.warn('Contribution calendar unavailable or could not be parsed:', err);
  }

  return {
    username: userData.login,
    name: userData.name || null,
    avatarUrl: userData.avatar_url || null,
    bio: userData.bio || null,
    followers: userData.followers || 0,
    publicRepos: userData.public_repos || 0,
    totalStars,
    mergedPRs,
    totalCommits,
    contributedTo,
    totalContributions,
    currentStreak,
    longestStreak,
    contributions: contributionData,
    recentActivityLevels,
  };
}

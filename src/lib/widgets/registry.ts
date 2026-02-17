import { githubStatsWidget } from "./github-stats";
import { socialBadgesWidget } from "./social-badges";
import { typingSvgWidget } from "./typing-svg";
import { skillIconsWidget } from "./skill-icons";
import { streakStatsWidget } from "./streak-stats";
import { topLanguagesWidget } from "./top-languages";
import { profileViewsWidget } from "./profile-views";
import { waveHeaderWidget } from "./wave-header";
import { trophiesWidget } from "./trophies";
import { activityGraphWidget } from "./activity-graph";
import { shieldsBadgesWidget } from "./shields-badges";
import { visitorCounterWidget } from "./visitor-counter";
import { quoteGeneratorWidget } from "./quote-generator";
import { spotifyNowPlayingWidget } from "./spotify-now-playing";
import { wakatimeStatsWidget } from "./wakatime-stats";
import { profileSummaryCardWidget } from "./profile-summary-card";
import { contributionSnakeWidget } from "./contribution-snake";
import { githubMetricsWidget } from "./github-metrics";
import { devToStatsWidget } from "./devto-stats";
import { stackoverflowStatsWidget } from "./stackoverflow-stats";
import { holopinBadgesWidget } from "./holopin-badges";
import { randomMemeWidget } from "./random-meme";
import { github3DContribWidget } from "./github-3d-contrib";
import { blogPostCardsWidget } from "./blog-post-cards";
import { codingTimeWidget } from "./coding-time";
import { pinRepoWidget } from "./pin-repo";
import type { Widget, WidgetCategory } from "./types";

export const widgets: Widget[] = [
  githubStatsWidget,
  streakStatsWidget,
  topLanguagesWidget,
  trophiesWidget,
  activityGraphWidget,
  socialBadgesWidget,
  typingSvgWidget,
  skillIconsWidget,
  profileViewsWidget,
  waveHeaderWidget,
  shieldsBadgesWidget,
  visitorCounterWidget,
  quoteGeneratorWidget,
  spotifyNowPlayingWidget,
  wakatimeStatsWidget,
  profileSummaryCardWidget,
  contributionSnakeWidget,
  githubMetricsWidget,
  devToStatsWidget,
  stackoverflowStatsWidget,
  holopinBadgesWidget,
  randomMemeWidget,
  github3DContribWidget,
  blogPostCardsWidget,
  codingTimeWidget,
  pinRepoWidget,
];

export function getWidgetById(id: string): Widget | undefined {
  return widgets.find((w) => w.id === id);
}

export function getWidgetsByCategory(cat: WidgetCategory): Widget[] {
  if (cat === "all") return widgets;
  return widgets.filter((w) => w.category === cat);
}

export function searchWidgets(query: string): Widget[] {
  const q = query.toLowerCase();
  return widgets.filter(
    (w) =>
      w.name.toLowerCase().includes(q) ||
      w.description.toLowerCase().includes(q),
  );
}

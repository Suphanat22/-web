export interface RoadmapStep {
  id: number;
  stage: string;
  title: string;
  description: string;
  role: string;
  details: string[];
}

export interface CommunityCard {
  id: number;
  title: string;
  theme: string;
  details: string[];
  buttonText: string;
  discordLink: string;
  characterImg: string;
  characterDesc: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface CoachTopic {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
}

export interface Reporter {
  id: string;
  name: string;
  district: string;
  avatarUrl: string;
  bio?: string;
  stories: Story[]; // This would likely be a subcollection in Firestore
  exposedTags?: string[];
  isNaradOfMonth?: boolean;
  badges?: ("Courage" | "Impact" | "Consistency")[];
}

export interface Story {
  id: string;
  title: string;
  reporterId?: string;
  reporterName?: string; // Denormalized for easy access
  location?: string;
  category:
    | "Corruption"
    | "Education Scam"
    | "Police Abuse"
    | "Environment"
    | "Governance"
    | "Other";
  content?: string; // Full story content
  description?: string; // Original submission
  mediaUrls?: { url: string; type: string }[];
  isAnonymous: boolean;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
  publishedAt?: Date;

  // AI Generated fields
  summary?: string;
  titleSuggestions?: string[];
  tags?: string[];
}

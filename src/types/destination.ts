export interface Activity {
  time: string;
  title: string;
  description: string;
}

export interface DayPlan {
  dayLabel: string;
  theme: string;
  activities: Activity[];
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  location: string;
  category: string;
  description: string;
  heroImage: string;
  tags: string[];
  itinerary: DayPlan[];
}
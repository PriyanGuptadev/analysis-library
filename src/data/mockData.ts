export type Asset = {
  id: number;
  type: "kpi" | "layout" | "storyboard";
  name: string;
  description: string;
  timestamp: string;
  featured?: boolean;
  trending?: boolean;
};

export const assets: Asset[] = [
  {
    id: 1,
    type: "kpi",
    name: "Revenue Growth",
    description: "Tracks revenue increase across regions",
    timestamp: "2 days ago",
    featured: true,
  },
  {
    id: 2,
    type: "layout",
    name: "Sales Overview",
    description: "Dashboard for quarterly sales performance",
    timestamp: "5 days ago",
    featured: true,
  },
  {
    id: 3,
    type: "kpi",
    name: "Customer Retention",
    description: "Measures returning customer percentage",
    timestamp: "1 week ago",
    trending: true,
  },
  {
    id: 4,
    type: "storyboard",
    name: "Executive Summary",
    description: "Presentation-ready performance insights",
    timestamp: "3 weeks ago",
    trending: true,
  },
];

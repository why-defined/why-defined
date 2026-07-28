export type DefinitionStatus = "完整" | "待补充";
export type DefinitionAccent = "coral" | "blue" | "amber" | "green" | "violet";

export type Definition = {
  slug: string;
  title: string;
  enTitle: string;
  course: string;
  courseKey: string;
  stage: string;
  teaser: string;
  symbol: string;
  accent: DefinitionAccent;
  questions: string[];
  prerequisites: string[];
  related: string[];
  status: DefinitionStatus;
  updatedAt: string;
  readingMinutes: number;
  sourcePath: string;
};

export type Course = {
  key: string;
  label: string;
  mark: string;
  count: number;
};

export type ArticleSection = {
  id: string;
  title: string;
  body: string;
};

export type DefinitionArticle = {
  slug: string;
  intro: string;
  sections: ArticleSection[];
};

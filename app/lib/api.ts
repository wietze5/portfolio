const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

export type Project = {
  id: number;
  title: string;
  slug: string;
  description: string;
  url: string | null;
  github_url: string | null;
  tags: string[];
  image: string | null;
};

export type Skill = {
  id: number;
  name: string;
  level: string;
};

export type About = {
  id: number;
  intro: string;
  body: string;
} | null;

async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`API error: ${path}`);
  return res.json();
}

export const getProjects = () => apiFetch<Project[]>("/projects");
export const getSkills = () => apiFetch<Skill[]>("/skills");
export const getAbout = () => apiFetch<About>("/about");

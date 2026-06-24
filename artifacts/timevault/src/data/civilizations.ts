import ancientIndia from "@assets/ancient-india_1782278538790.json";
import ancientEgypt from "@assets/ancient-egypt_1782278538790.json";
import ancientGreece from "@assets/ancient-greece_1782278538789.json";
import ancientRome from "@assets/ancient-rome_1782278538788.json";

export interface Civilization {
  name: string;
  overview: string;
  history: string;
  religion: string;
  culture: string;
  architecture: string;
  inventions: string;
  famous_people: { name: string; role: string; achievement: string }[];
  fun_facts: string[];
  faqs: { question: string; answer: string }[];
}

export const civilizationsData: Civilization[] = [
  ancientIndia,
  ancientEgypt,
  ancientGreece,
  ancientRome,
];

export const getCivilizationSlug = (name: string) => 
  name.toLowerCase().replace(/\s+/g, '-');

export const getCivilizationBySlug = (slug: string): Civilization | undefined => 
  civilizationsData.find(c => getCivilizationSlug(c.name) === slug);

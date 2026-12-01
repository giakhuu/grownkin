import type { Metadata } from 'next';
import { THEMES, STAGES, type PetStage, type PetTheme } from '../../../pets/catalog';
import PetExperience from '../pet-experience';
import '../pet.css';

export const metadata: Metadata = { title: 'Pet studio - Grownkin', robots: { index: false, follow: false } };

export default async function PetPreviewPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const theme = params.capture as PetTheme;
  const stage = Number(params.stage) as PetStage;
  const capture = THEMES.includes(theme) && STAGES.includes(stage) ? { theme, stage } : undefined;
  const showcaseTheme = params.showcase as PetTheme;
  const showcase = THEMES.includes(showcaseTheme) && STAGES.includes(stage) ? { theme: showcaseTheme, stage } : undefined;
  return <PetExperience preview capture={capture} showcase={showcase} />;
}

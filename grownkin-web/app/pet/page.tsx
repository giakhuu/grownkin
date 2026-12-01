import type { Metadata } from 'next';
import PetExperience from './pet-experience';
import './pet.css';

export const metadata: Metadata = { title: 'My pet - Grownkin', description: 'A soft little companion, growing alongside your real-world progress.' };

export default function PetPage() {
  return <PetExperience />;
}

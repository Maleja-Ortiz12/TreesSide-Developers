import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { HomeClosing } from '@/components/home/HomeClosing';
import { Navbar } from '@/components/Navbar';
import { MotionShell } from '@/components/motion/MotionShell';
import { Reveal } from '@/components/motion/Reveal';
import { TeamMembers } from '@/components/team/TeamMembers';
import { TeamCapabilities, TeamClosingCta, TeamExperience, TeamHero } from '@/components/team/TeamSections';
import { experienceCaptures, memberViews } from '@/components/team/teamSummary';
import styles from './page.module.css';

export const metadata: Metadata = pageMetadata('/equipo', {
  title: 'Nuestro equipo | TreesSet Developers',
  description: 'Conoce a los integrantes de TreesSet Developers: sus habilidades, formación, proyectos y portafolios profesionales.',
});

export default function TeamPage() {
  const members = memberViews();
  return (
    <MotionShell>
      <Navbar />
      <main className={styles.main}>
        <Reveal first><TeamHero initials={members.map(member => member.initials)} /></Reveal>
        <Reveal><TeamMembers members={members} /></Reveal>
        <Reveal><TeamCapabilities /></Reveal>
        <Reveal><TeamExperience captures={experienceCaptures()} /></Reveal>
        <Reveal><TeamClosingCta /></Reveal>
      </main>
      <HomeClosing showClosing={false} />
    </MotionShell>
  );
}

import { Source_Serif_4 } from 'next/font/google';
import {
  HeroSection,
  ExpertiseSection,
  WorkflowsSection,
  DashboardPreviewSection,
} from '@/features/home';
import { EstimatorCard } from '@/features/estimator';
import { TestimonialsSection, FoundingClientsSection } from '@/features/social-proof';
import { ContactWizard } from '@/features/contact';

// Serif for the hero headline (var(--font-serif) in HeroSection.css). Declared on this page rather than in the
// root layout or a shared component, so only the homepage downloads it.
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

/** Homepage: composes feature sections in reading order. Sections own their content and behavior. */
export default function HomePage() {
  return (
    <>
      <div className="bg-decor bg-decor-1" />
      <div className="bg-decor bg-decor-2" />

      <main className={sourceSerif.variable}>
        <HeroSection />
        <ExpertiseSection />
        <WorkflowsSection compact />
        <DashboardPreviewSection />
        <EstimatorCard />
        {/* Renders nothing until real, approved testimonials are added */}
        <TestimonialsSection />
        <FoundingClientsSection />
        <ContactWizard />
      </main>
    </>
  );
}

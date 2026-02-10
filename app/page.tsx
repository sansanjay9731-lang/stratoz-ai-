import { Hero } from '@/components/home/Hero';
import { ServicesGrid } from '@/components/ServicesGrid';
import { Framework } from '@/components/Framework';
import { Industries } from '@/components/home/Industries';
import { CTA } from '@/components/CTA';
import { TechStackMarquee } from '@/components/ui/TechStackMarquee';

export default function Home() {
  return (
    <>
      <Hero />
      <TechStackMarquee />
      <ServicesGrid />
      <Industries />
      <Framework />
      <CTA />
    </>
  );
}

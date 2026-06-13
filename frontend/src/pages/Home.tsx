import { Seo } from '@/components/Seo';
import { Hero } from '@/components/sections/Hero';
import { StatsBar } from '@/components/sections/StatsBar';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { ArchitectureFlow } from '@/components/sections/ArchitectureFlow';
import { DashboardShowcase } from '@/components/sections/DashboardShowcase';
import { CTASection } from '@/components/sections/CTASection';
import { SITE } from '@/lib/content';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: `${SITE.name} — ${SITE.fullName}`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: SITE.description,
  author: { '@type': 'Organization', name: SITE.developer },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Custom pricing' },
};

const Home = () => (
  <>
    <Seo path="/" jsonLd={jsonLd} />
    <Hero />
    <StatsBar />
    <FeatureGrid />
    <ArchitectureFlow />
    <DashboardShowcase />
    <CTASection />
  </>
);

export default Home;

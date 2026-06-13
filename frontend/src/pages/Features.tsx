import { Seo } from '@/components/Seo';
import { PageHeader } from '@/components/sections/PageHeader';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { DashboardShowcase } from '@/components/sections/DashboardShowcase';
import { CTASection } from '@/components/sections/CTASection';
import { CAPABILITIES } from '@/lib/content';

const Features = () => (
  <>
    <Seo
      title="Features"
      description="Real-time vehicle detection, counting & classification, traffic prediction, jam detection, and adaptive signal control — the full RMS feature set."
      path="/features"
    />
    <PageHeader
      eyebrow="Features"
      title="A complete AI traffic platform"
      description="RMS turns ordinary cameras into intelligent sensors and gives operators the tools to act on what they see."
    />
    <FeatureGrid
      items={CAPABILITIES}
      title="Platform capabilities"
      subtitle="Eight core capabilities spanning detection, prediction, and control."
    />
    <DashboardShowcase />
    <CTASection />
  </>
);

export default Features;

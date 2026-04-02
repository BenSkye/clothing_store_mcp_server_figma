import { BrandStrip } from '@/components/brand-strip';
import { HeroSection } from '@/components/hero-section';
import { NewsletterSection } from '@/components/newsletter-section';
import { ProductSection } from '@/components/product-section';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { StyleSection } from '@/components/style-section';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="bg-accent px-4 py-3 text-center text-xs font-medium text-white sm:text-sm">
        Sign up and get 20% off to your first order. Sign Up Now
      </div>
      <SiteHeader />
      <HeroSection />
      <BrandStrip />
      <ProductSection />
      <StyleSection />
      <TestimonialsSection />
      <NewsletterSection />
      <SiteFooter />
    </main>
  );
}
import Button from '../ui/Button';
import LazyImage from '../ui/LazyImage';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Hero Background Image */}
      <LazyImage
        src="/images/hero/beekeeper-sunset.jpg"
        alt="Beekeeper carefully tending hives at golden hour surrounded by wildflowers"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay + Subtle Honeycomb Pattern */}
      <div className="absolute inset-0 bg-neutral-900/60 hero-overlay" />

      {/* Content Container – Exact spacing from Figma */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <span className="inline-block mb-6 rounded-full bg-bee-500 px-4 py-2 text-sm font-semibold tracking-wider text-white uppercase">
            100% Raw & Unfiltered
          </span>

          {/* Main Headline – Playfair Display */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            Pure Honey from
            <br />
            <span className="text-primary-500">Thriving Hives</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-neutral-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Single-origin raw honey harvested with care from regenerative apiaries. 
            Every jar supports pollinators, biodiversity, and your well-being.
          </p>

          {/* CTA Buttons – Exact spacing & variants from design */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="w-full sm:w-auto min-w-[200px]">
              Shop Honey Collection
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto min-w-[200px] border-white text-white hover:bg-white hover:text-neutral-900">
              Learn Our Story
            </Button>
          </div>

          {/* Trust Indicators – Small line under CTAs */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-neutral-200">
            <span>✓ Family-Owned Since 2012</span>
            <span>✓ Certified Bee-Friendly</span>
            <span>✓ Carbon Neutral Shipping</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
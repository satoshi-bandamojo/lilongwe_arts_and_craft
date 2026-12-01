import { HeroSection } from '../components/HeroSection';

export function GalleryPage() {
  return (
    <div>
      <HeroSection
        kicker="Creative Showcase"
        title="Work from local artists and makers"
        description="When LCAC has access to suitable work, this page will show art and craft from Mtandire and across Malawi."
        note="Gallery images will be added when authentic community work is available."
      />

      <section className="py-16 sm:py-20 bg-[#F2EBDD]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-lg border border-dashed border-[#272522]/25 bg-[#F7F2E8] text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#272522]">
              Gallery work is not yet available.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#272522]/70">
              No gallery images have been published. Images will be added only when authentic work is available.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import { images } from "@/assets/assets";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";

const HeroSection = () => {
  const reviewData = {
    name: "Ronnie Hamill",
    message:
      "I can't express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.",
  };

  return (
    <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-between overflow-hidden px-6 lg:flex-row">
      
      {/* Left Content */}
      <div className="mt-2 w-full text-center text-white lg:w-1/2 lg:text-left">
        <h1 className="mb-4 text-5xl font-semibold sm:text-6xl lg:text-7xl">
          Earth's Exhale
        </h1>

        <p className="mx-auto max-w-md text-sm leading-relaxed opacity-80 sm:text-base lg:mx-0">
          Earth Exhale symbolizes the purity and vitality of nature and its
          essential role in sustaining life on our planet.
        </p>

        {/* CTA Actions */}
        <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
          <Button text="Buy Now" />

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white transition hover:bg-white/10"
            aria-label="Play video"
          >
            <span className="text-sm text-white">▶</span>
          </button>

          <span className="font navbar text-sm text-white/80">Live Demo...</span>
        </div>

        {/* Review Card */}
        <div className="mt-14 max-w-sm">
          <GlassCard className="flex flex-col gap-4 p-4">
            <div className="flex items-center gap-4">
              <img
                src={images.reviewUser}
                alt="Customer review"
                className="h-14 w-14 rounded-full object-cover"
              />

              <div>
                <h3 className="text-lg font-semibold text-white">
                  {reviewData.name}
                </h3>

                <p className="text-yellow-400">
                  ★★★★<span className="text-yellow-200">★</span>
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/90">
              {reviewData.message}
            </p>
          </GlassCard>
        </div>
      </div>

      {/* Right Side Plant Card */}
      <div className="relative mt-16 flex w-full justify-center lg:mt-0 lg:w-1/2 ">
        
        {/* Plant Image */}
        <div className="pointer-events-none absolute -top-22 z-20">
          <img
            src={images.productPlant1}
            alt="Aglaonema plant"
            className="mt-6 w-[260px] drop-shadow-2xl sm:w-[320px] lg:w-[290px]"
          />
        </div>

        {/* Product Card */}
        <GlassCard
          clipped
          className="relative mx-auto min-h-[400px] w-full max-w-[340px] overflow-hidden p-10 pt-48"
        >
          <p className="text-sm opacity-80">Indoor Plant</p>

          <div className="mb-5 flex items-center gap-2">
            <h2 className="text-2xl font-Regular tracking-wide">
              Aglaonema Plant
            </h2>

            <span className="cursor-pointer text-lg justify-end">{">"}</span>
          </div>

          <button className="rounded-xl border border-white/60 px-5 py-2 text-white/90 transition hover:bg-white/20">
            Buy Now
          </button>

          {/* Slider Indicators */}
          <div className="mt-10 flex items-center justify-center gap-2">
            <span className="h-2 w-10 rounded-full bg-white/80"></span>
            <span className="h-2 w-2 rounded-full bg-white/40"></span>
            <span className="h-2 w-2 rounded-full bg-white/40"></span>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default HeroSection;
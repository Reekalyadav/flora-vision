import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { images } from "@/assets/assets";

const FeaturedPlants = () => {
  return (
    <section className="min-h-screen px-6 py-14">
      
      <div className="mb-20 text-center">
        <SectionHeading
          text1="Our"
          text2="Best O2"
        />
      </div>

      <GlassCard
        className="
          mx-auto flex w-full max-w-6xl flex-col items-center
          justify-between gap-10 overflow-visible rounded-[40px]
          p-6 sm:p-10 lg:flex-row
        "
      >
        
        {/* Plant Image */}
        <div className="flex w-full justify-center lg:w-1/2 lg:justify-start">
          <img
            src={images.productPlant1}
            alt="O2 Plant"
            className="
              w-[260px] object-contain drop-shadow-2xl
              sm:w-[300px] lg:w-[380px]
            "
          />
        </div>

        {/* Content */}
        <div className="flex w-full flex-col text-white lg:w-1/2">
          
          <h2 className="text-xl font-semibold leading-snug sm:text-2xl">
            We Have Small And Best O2 Plant Collections
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Oxygen-producing plants release oxygen through the process
            of photosynthesis and help improve indoor air quality.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Many plants also help filter pollutants and toxins from
            the environment, making the air cleaner and healthier.
          </p>

          <div className="mt-6 flex items-center justify-between">
            
            <Button text="Explore" />

            <div className="flex items-center gap-4">
              
              <img
                src={images.rightArrow}
                alt="Previous slide"
                className="h-5 w-5 rotate-180 cursor-pointer opacity-80"
              />

              <span className="text-md">
                01/
                <span className="text-xs opacity-80">
                  04
                </span>
              </span>

              <img
                src={images.rightArrow}
                alt="Next slide"
                className="h-5 w-5 cursor-pointer opacity-80"
              />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Slider Indicators */}
      <div className="mt-10 flex items-center justify-center gap-3">
        <span className="h-2 w-6 rounded-full bg-white/70"></span>
        <span className="h-2 w-2 rounded-full bg-white/70"></span>
        <span className="h-2 w-2 rounded-full bg-white/70"></span>
      </div>
    </section>
  );
};

export default FeaturedPlants;
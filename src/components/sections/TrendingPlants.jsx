import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { images } from "@/assets/assets";

const trendingPlants = [
  {
    id: 1,
    title: "For Your Desk Decoration",
    desc: "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference.",
    price: "599",
    image: images.productPlant2,
    imagePosition: "left",
  },

  {
    id: 2,
    title: "Fresh Indoor Decoration",
    desc: "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.",
    price: "399",
    image: images.heroPlant,
    imagePosition: "right",
  },
];

const TrendingPlants = () => {
  return (
    <section className="mx-auto mt-8 min-h-screen max-w-7xl px-4 lg:px-0">
      
      <div className="text-center">
        <SectionHeading
          text1="Our"
          text2="Trendy Plants"
        />
      </div>

      <div className="mt-12 space-y-14">
        
        {trendingPlants.map((plant) => (
          <GlassCard
            key={plant.id}
            className="
              relative mx-auto flex min-h-[400px] w-full flex-col
              items-center justify-center gap-4 overflow-hidden rounded-3xl
              p-6 lg:min-h-[280px] lg:w-[1200px]
              lg:flex-row lg:justify-between lg:overflow-visible
              lg:rounded-[86px] lg:px-10 lg:py-14
            "
          >
            
            {/* Left Image */}
            {plant.imagePosition === "left" && (
              <img
                src={plant.image}
                alt={plant.title}
                className="
                  z-10 h-auto w-48 object-contain drop-shadow-xl
                  lg:absolute lg:-bottom-2 lg:-left-6 lg:w-[420px]
                "
              />
            )}

            {/* Content */}
            <div
              className={`
                z-20 max-w-xs text-center text-white lg:max-w-sm lg:text-left
                ${plant.imagePosition === "left" ? "lg:ml-auto" : ""}
              `}
            >
              <h2 className="text-xl font-semibold">
                {plant.title}
              </h2>

              <p className="mt-3 text-sm opacity-80">
                {plant.desc}
              </p>

              <p className="mt-4 text-lg font-semibold">
                Rs. {plant.price}/-
              </p>

              <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
                <Button text="Explore" />

                <button className="flex h-10 w-10 items-center justify-center rounded-sm border border-white">
                  <img
                    src={images.bagIcon}
                    alt="Cart icon"
                    className="h-5 w-5"
                  />
                </button>
              </div>
            </div>

            {/* Right Image */}
            {plant.imagePosition === "right" && (
              <img
                src={plant.image}
                alt={plant.title}
                className="
                  z-10 h-auto w-48 object-contain drop-shadow-xl
                  lg:absolute lg:-right-6 lg:-bottom-10 lg:w-[420px]
                "
              />
            )}
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default TrendingPlants;
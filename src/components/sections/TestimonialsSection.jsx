import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { images } from "@/assets/assets";

const reviews = [
  {
    id: 1,
    image: images.testimonial1,
    name: "Shelly Russel",
    message:
      "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
  },

  {
    id: 2,
    image: images.testimonial2,
    name: "Lula Rolfson",
    message:
      "Each plant has its own unique charm and personality. They’ve already started brightening up my space.",
  },

  {
    id: 3,
    image: images.testimonial3,
    name: "Carol Huels",
    message:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="min-h-screen px-6 py-20">
      
      <div className="mx-auto max-w-7xl">
        
        <div className="mb-16 text-center">
          <SectionHeading
            text1="Customer"
            text2="Review"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          
          {reviews.map((review) => (
            <GlassCard
              key={review.id}
              clipped
              className="flex min-h-[320px] flex-col p-6"
            >
              
              <div className="mb-5 flex items-center gap-5">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-2xl font-semibold text-white">
                    {review.name}
                  </h3>

                  <p className="text-yellow-400">
                    ★★★★<span className="text-yellow-200">★</span>
                  </p>
                </div>
              </div>

              <p className="mt-4 text-lg leading-relaxed text-white/90">
                {review.message}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
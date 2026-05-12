import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import { images } from "@/assets/assets";

const plants = [
  {
    id: 1,
    src: images.productPlant1,
    title: "Aglaonema Plant",
    desc: "The Aglaonema plant is known for its attractive foliage and easy indoor care.",
    price: "300",
  },

  {
    id: 2,
    src: images.productPlant2,
    title: "Plantain Lilies",
    desc: "Hostas are decorative plants grown mainly for their lush and layered leaves.",
    price: "380",
  },

  {
    id: 3,
    src: images.productPlant3,
    title: "Cactus",
    desc: "Cactus plants are well known for thriving in dry and arid environments.",
    price: "259",
  },

  {
    id: 4,
    src: images.productPlant4,
    title: "Swiss Cheese Plant",
    desc: "A tropical indoor plant recognized for its unique perforated leaves.",
    price: "400",
  },

  {
    id: 5,
    src: images.productPlant5,
    title: "Sansevieria Plant",
    desc: "A low-maintenance indoor plant with a clean and modern appearance.",
    price: "450",
  },

  {
    id: 6,
    src: images.productPlant6,
    title: "Agave Plant",
    desc: "Agave plants feature thick fleshy leaves arranged in a striking rosette shape.",
    price: "300",
  },
];

const BestSellerSection = () => {
  return (
    <section className="min-h-screen px-6 py-16">
      
      <div className="mb-20 text-center">
        <SectionHeading
          text1="Our"
          text2="Top"
          text3="Selling Plants"
        />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-20 top-55 sm:grid-cols-2 lg:grid-cols-3">
        
        {plants.map((plant) => (
          <ProductCard
            key={plant.id}
            src={plant.src}
            title={plant.title}
            desc={plant.desc}
            price={plant.price}
          />
        ))}
      </div>
    </section>
  );
};

export default BestSellerSection;
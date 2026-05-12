import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { images } from "@/assets/assets";

const ProductCard = ({
  src,
  title,
  desc,
  price,
}) => {
  return (
    <section className="relative">
      
      {/* Plant Image */}
      <div className="pointer-events-none absolute left-1/2 z-10 w-full max-w-sm -translate-x-1/2 overflow-hidden">
        <img
          src={src}
          alt={title}
          className="block h-full w-full object-contain"
        />
      </div>

      {/* Product Details */}
      <GlassCard clipped className="pt-44">
        <div className="space-y-4">
          <h3 className="text-3xl font-normal">
            {title}
          </h3>

          <p className="text-base font-normal text-white/80">
            {desc}
          </p>

          <p className="text-base">
            Rs {price}
          </p>

          <div className="flex items-center justify-between pt-2">
            <Button text="Buy Now" />

            <button className="flex h-10 w-10 items-center justify-center rounded-sm border border-white">
              <img
                src={images.bagIcon}
                alt="Cart icon"
                className="w-5"
              />
            </button>
          </div>
        </div>
      </GlassCard>
    </section>
  );
};

export default ProductCard;
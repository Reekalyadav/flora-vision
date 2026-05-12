import { images } from "@/assets/assets";

const quickLinks = [
  {
    id: 1,
    label: "Home",
    path: "#home",
  },

  {
    id: 2,
    label: "Plants",
    path: "#plants",
  },

  {
    id: 3,
    label: "Contact",
    path: "#contact",
  },

  {
    id: 4,
    label: "Privacy",
    path: "#privacy",
  },
];

const Footer = () => {
  return (
    <footer className="px-6 py-16 md:px-10">
      
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
        
        {/* Brand Info */}
        <div className="space-y-5">
          
          <div className="flex items-center gap-3">
            <img
              src={images.logo}
              alt="FloraVision logo"
              className="h-14 w-14"
            />

            <h2 className="text-4xl font-black">
              FloraVision.
            </h2>
          </div>

          <p className="max-w-md leading-relaxed text-white/80">
            From lush indoor greens to vibrant outdoor blooms,
            our plants are crafted to elevate your living
            environment.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4 md:text-center">
          
          <h3 className="text-2xl font-bold">
            Quick Links
          </h3>

          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.path}
                  className="transition hover:text-green-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-5">
          
          <h3 className="text-2xl font-bold">
            For Every Update
          </h3>

          <form className="flex max-w-sm items-center gap-2 rounded-md border border-white p-2">
            
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full bg-transparent px-2 outline-none"
            />

            <button
              type="submit"
              className="rounded-md bg-white px-5 py-3 text-xs text-black transition hover:bg-white/80"
            >
              SUBSCRIBE
            </button>
          </form>

          {/* Social Links */}
          <div className="flex gap-5 pt-2 text-sm font-semibold">
            <span className="cursor-pointer transition hover:text-green-300">
              FB
            </span>

            <span className="cursor-pointer transition hover:text-green-300">
              TW
            </span>

            <span className="cursor-pointer transition hover:text-green-300">
              LI
            </span>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-white/70">
        <p>FloraVision © All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
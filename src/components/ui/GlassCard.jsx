const GlassCard = ({
  children,
  className = "",
  clipped = false,
}) => {

  const customStyle = clipped
    ? {
        clipPath:
          "polygon(0% 0%, 50% 5.5%, 100% 0%, 100% 100%, 0% 100%)",
      }
    : {};

  return (
    <div
      style={customStyle}
      className={`
        rounded-[2rem]
        border border-white/20
        bg-white/5
        backdrop-blur-sm
        shadow-md
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;
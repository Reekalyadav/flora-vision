const Button = ({ text, className = "" }) => {
  return (
    <button
      className={`px-8 py-2.5 border border-white rounded-sm text-white font-light cursor-pointer hover:bg-white/10 transition ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
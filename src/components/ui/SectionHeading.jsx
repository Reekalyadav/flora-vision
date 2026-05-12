const SectionHeading = ({
  text1,
  text2,
  text3,
  text4,
}) => {
  return (
    <div className="inline-flex items-center gap-3 px-3 text-center">
      
      <span className="h-10 w-10 rounded-bl-2xl border-b-2 border-l-2"></span>

      <h2 className="text-xl font-semibold text-white sm:text-2xl lg:text-3xl">
        {text1} {text2} {text3} {text4}
      </h2>

      <span className="h-10 w-10 rounded-tr-2xl border-r-2 border-t-2"></span>
    </div>
  );
};

export default SectionHeading;
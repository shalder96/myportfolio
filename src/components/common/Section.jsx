const Section = ({ id, children, className = "", containerClassName = "" }) => {
  return (
    <section id={id} className={`py-24 ${className}`}>
      <div
        className={`max-w-7xl mx-auto px-4 md:px-6 lg:px-8 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

export default Section;

import CountUp from "react-countup";

const StatCard = ({ title, value }) => {
  return (
    <div
      className="
        p-6
        min-h-[120px]
        text-center
        rounded-2xl
        border border-slate-700
        bg-slate-900/30
        backdrop-blur-sm
        transition-all duration-300
        hover:-translate-y-2
        hover:scale-105
        hover:border-blue-500
        hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]
      "
    >
      <h3
        className="
          text-3xl md:text-4xl
          font-bold
          text-transparent
          bg-clip-text
          bg-gradient-to-r
          from-pink-500
          via-purple-500
          to-blue-500
        "
      >
        <CountUp end={value} duration={2} />+
      </h3>

      <p className="mt-3 text-sm font-medium tracking-wide text-gray-300">
        {title}
      </p>
    </div>
  );
};

export default StatCard;

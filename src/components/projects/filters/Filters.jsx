import React, { useState } from "react";
import { projectData } from "../../../data/projectData";

const filters = [
  "All",
  "Featured",
  ...new Set(projectData.flatMap((project) => project.categories || [])),
];

const Filters = ({ initialFilter, onFilterChange }) => {
  const [active, setActive] = useState(initialFilter);

  const handleFilter = (filter) => {
    setActive(filter);
    if (typeof onFilterChange === "function") onFilterChange(filter);
  };

  return (
    <nav aria-label="Project filters" className="py-2">
      <div className="flex items-center px-3">
        <div className="flex gap-3 pb-1 overflow-x-auto scrollbar-hide">
          {filters.map((filter) => {
            const isActive = active === filter;
            return (
              <button
                key={filter}
                onClick={() => handleFilter(filter)}
                aria-pressed={isActive}
                className={`whitespace-nowrap px-4 py-2 text-md rounded-sm font-medium transition-all duration-300
                  ${isActive ? "bg-blue-600 text-white shadow-lg" : "text-gray-300 hover:text-blue-400"}
                  `}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Filters;

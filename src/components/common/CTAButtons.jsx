import { useState } from "react";

import ResumeDownloadModal from "../resume/ResumeDownloadModal";

const CTAButtons = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="flex flex-wrap gap-4 mt-6">
        <a
          href="#projects"
          className="px-6 py-3 font-medium text-white transition-all duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 hover:scale-105"
        >
          View Projects
        </a>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-6 py-3 font-medium text-blue-500 transition-all duration-300 border border-blue-500 rounded-lg hover:bg-blue-500 hover:text-white hover:scale-105"
        >
          Download Resume
        </button>
      </div>

      <ResumeDownloadModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default CTAButtons;

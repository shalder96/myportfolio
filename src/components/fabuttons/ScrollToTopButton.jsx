import { useState, useEffect } from "react";
import { Box, Fab } from "@mui/material";
import { IoIosArrowUp } from "react-icons/io";
import Zoom from "@mui/material/Zoom";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 80,
        right: 24,
        zIndex: 999,
        boxShadow: "none",
      }}
    >
      <Zoom in={visible}>
        <Fab
          aria-label="scroll-to-top"
          onClick={handleScrollToTop}
          sx={{
            width: 36,
            height: 36,
            backgroundColor: "linear-gradient(135deg,#2563eb,#4f46e5)",
            color: "#fff",
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        >
          <IoIosArrowUp color="0000ee"  />
        </Fab>
      </Zoom>
    </Box>
  );
}

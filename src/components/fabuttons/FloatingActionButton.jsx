import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import ContrastIcon from "@mui/icons-material/Contrast";
import { keyframes } from "@emotion/react";

const float = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0); }
`;

export default function ThemeToggleFab({ onClick }) {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 999,
        animation: `${float} 2s ease-in-out infinite`,
      }}
    >
      <Fab
        color="primary"
        aria-label="toggle-theme"
        onClick={onClick}
        sx={{
          width: 48,
          height: 48,
          transition: "all 0.3s ease",

          "&:hover": {
            transform: "scale(1.1)",
          },
        }}
      >
        <ContrastIcon />
      </Fab>
    </Box>
  );
}

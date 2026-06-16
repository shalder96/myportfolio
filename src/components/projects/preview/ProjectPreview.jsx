import { useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { Layers } from "lucide-react";
import { trackProjectView } from "../../../api/analyticService";

const ProjectPreview = ({ project }) => {
  useEffect(() => {
    if (project) {
      trackProjectView(project.title);
    }
  }, [project]);
  if (!project) {
    return (
      <Box p={4} minHeight={"70vh"} alignContent={"center"} flex={1}>
        <Typography variant="h6" color="#ddd5" textAlign="center">
          👈 Select a project from the sidebar to view details.
        </Typography>
      </Box>
    );
  }

  return (
    <Box px={3} display={"flex"} flexDirection={"column"} gap={2} flex={1}>
      {/* IMAGE  */}
      <Box
        component="img"
        src={project.image}
        alt={project.title}
        sx={{
          width: "100%",
          objectFit: "cover",
          borderRadius: 3,
          maxHeight: 400,
          boxShadow: 6,
        }}
      />
      {/* TECH  */}
      <Box display="flex" alignItems="flex-start" gap={2}>
        <Layers size={24} />
        <Box display="flex" flexWrap="wrap" gap={1}>
          {project.tech.slice(0, 5).map((tech) => (
            <Box
              key={tech}
              sx={{
                px: 1.5,
                py: 0.5,
                borderRadius: "999px",
                background: "linear-gradient(135deg,#1e3a8a,#312e81)",
                border: "1px solid rgba(255,255,255,0.08)",
                fontSize: {
                  xs: "0.72rem",
                  md: "0.85rem",
                },
                fontWeight: 500,
              }}
            >
              {tech}
            </Box>
          ))}
          {project.tech.length > 5 && (
            <Box
              px={1.5}
              py={0.5}
              bgcolor="#312e81"
              borderRadius="20px"
              fontSize="0.875rem"
            >
              +{project.tech.length - 5} More
            </Box>
          )}
        </Box>
      </Box>
      {/* DESCRIPTION */}
      <Typography
        variant="body1"
        display={"flex"}
        alignItems={"flex-start"}
        gap={2}
      >
        <DescriptionOutlinedIcon sx={{ fontSize: 28 }} />
        {project.description}
      </Typography>

      {/* BUTTONS  */}
      <Box display="flex" gap={2} mt={2}>
        {project.live && (
          <Button
            variant="contained"
            color="primary"
            href={project.live}
            target="_blank"
          >
            Live Demo
          </Button>
        )}
        {project.sourceCode && (
          <Button
            variant="outlined"
            color="secondary"
            href={project.sourceCode}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default ProjectPreview;

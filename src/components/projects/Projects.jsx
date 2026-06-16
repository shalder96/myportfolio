import React, { useState } from "react";
import { Box, Drawer, Typography, Button } from "@mui/material";
import { MdMenu } from "react-icons/md";
import Filters from "./filters/Filters";
import SectionHeading from "../common/SectionHeading";
import Section from "../common/Section";
import Sidebar from "./sidebar/Sidebar";
import ProjectPreview from "./preview/ProjectPreview";
import { projectData } from "../../data/projectData";

function Projects() {
  const [filter, setFilter] = useState("Featured");
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const filteredProjects = projectData.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Featured") return project.featured === true;
    if (Array.isArray(project.categories)) {
      return project.categories.includes(filter);
    }
    return false;
  });

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);

    const newProjects = projectData.filter((project) => {
      if (newFilter === "All") return true;
      if (newFilter === "Featured") return project.featured;

      return (
        Array.isArray(project.categories) &&
        project.categories.includes(newFilter)
      );
    });

    setSelectedProject(newProjects.length ? newProjects[0] : null);
  };

  // 🔹 Drawer toggle handlers
  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };
  return (
    <Section id="projects">
      {/* HEADING + FILTERS */}
      <Box position="relative" mb={2}>
        <SectionHeading
          title="Projects"
          subtitle="A collection of web applications, learning projects, and real-world solutions built with modern technologies."
          handleDrawerToggle={handleDrawerToggle}
        />
        <Filters
          projects={projectData}
          initialFilter="Featured"
          onFilterChange={handleFilterChange}
        />
      </Box>

      {/* MAIN CONTENT AREA */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        sx={{ color: "white" }}
      >
        {/* DESKTOP SIDEBAR */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            width: isCollapsed ? 80 : 280,
            flexShrink: 0,
            transition: "width 0.3s ease",
          }}
        >
          <Sidebar
            isCollapsed={isCollapsed}
            setIsCollapsed={setIsCollapsed}
            projects={filteredProjects}
            selectedProject={selectedProject}
            onSelect={setSelectedProject}
          />
        </Box>
        {/* Mobile Project Button  */}
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            mb: 2,
          }}
        >
          <Button
            size="small"
            variant="outlined"
            startIcon={<MdMenu />}
            onClick={handleDrawerToggle}
          >
            Projects
          </Button>
        </Box>

        {/* PROJECT PREVIEW */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          {filteredProjects.length === 0 ? (
            <Box textAlign="center">
              <Typography variant="h6">No projects found</Typography>

              <Typography variant="body2">Try another category.</Typography>
            </Box>
          ) : (
            <ProjectPreview project={selectedProject} />
          )}
        </Box>
      </Box>

      {/* MOBILE DRAWER (SIDEBAR) */}
      <Drawer
        anchor="left"
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            backgroundColor: "#131d45",
            width: 280,
            borderRight: "1px solid #243781",
            color: "white",
            overflowY: "auto",
            height: "100vh",
            paddingTop: "16px",
          },
        }}
      >
        <Box sx={{ height: "100%", overflowY: "auto" }}>
          <Sidebar
            projects={filteredProjects}
            selectedProject={selectedProject}
            onSelect={(project) => {
              setSelectedProject(project);
              setMobileOpen(false);
            }}
          />
        </Box>
      </Drawer>
    </Section>
  );
}

export default Projects;

import { ProSidebar, Menu, MenuItem, SidebarContent } from "react-pro-sidebar";
import "react-pro-sidebar/dist/css/styles.css";
import { Box, IconButton, Typography } from "@mui/material";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";

const ProjectItems = ({ project, selectedProject, onSelect }) => {
  const isActive = selectedProject?.id === project.id;

  return (
    <MenuItem
      active={isActive}
      onClick={() => {
        console.log("Clicked:", project.title);
        onSelect(project);
      }}
      style={{
        color: isActive ? "#c2410c" : "white",
        backgroundColor: isActive ? "#1f2a60" : "transparent",
      }}
    >
      <Box display="flex" alignItems="center" gap="10px">
        <img
          src={project.image}
          alt={project.title}
          width={40}
          height={40}
          style={{
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        <Box>
          <Typography variant="body1">{project.title}</Typography>
        </Box>
      </Box>
    </MenuItem>
  );
};

const Sidebar = ({
  projects,
  selectedProject,
  onSelect,
  isCollapsed,
  setIsCollapsed,
}) => {
  return (
    <Box
      sx={{
        height: "100%",
        overflowY: "auto",
        "& .pro-sidebar-inner": {
          backgroundColor: "#131d45 !important",
          borderRadius: "12px",
          border: "1px solid #243781",
        },
        "& .pro-inner-item:hover": { color: "#c2410c !important" },
        "& .pro-inner-item.active, & .pro-inner-item.active .pro-item-content":
          { color: "#c2410c !important" },
      }}
    >
      <ProSidebar collapsed={isCollapsed} style={{zIndex: 1}}>
        <SidebarContent>
          <Menu iconShape="square">
            {/* COLLAPSE TOGGLE  */}
            <MenuItem
              onClick={() => setIsCollapsed(!isCollapsed)}
              icon={<MenuOutlinedIcon />}
              style={{ marginBottom: "10px" }}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Typography variant="h6" color="white">
                  Projects <ArrowDownwardOutlinedIcon fontSize="small" />
                </Typography>
              </Box>
            </MenuItem>

            {/* PROJECT LISTS  */}
            {projects && projects.length > 0 ? (
              projects.map((project) => (
                <ProjectItems
                  key={project.id}
                  project={project}
                  selectedProject={selectedProject}
                  onSelect={onSelect}
                />
              ))
            ) : (
              <Typography color="gray" p={2}>
                No projects available.
              </Typography>
            )}
          </Menu>
        </SidebarContent>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;

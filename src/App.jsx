import Sidebar from "./components/Sidebar";
import EmptyPage from "./components/EmptyPage";
import ProjectCreated from "./components/ProjectCreated";
import SelectedProject from "./components/SelectedProject";
import { useState } from "react";

function App() {
  const [showProject, setShowProject] = useState({
    selectedProjectID: undefined,
    projects: [],
  });

  function handleAddNewTask(taskText) {
    setShowProject((prev) => {
      const updatedProjects = prev.projects.map((project) => {
        if (project.id === prev.selectedProjectID) {
          // Add task only to the currently selected project
          return {
            ...project,
            tasks: [...project.tasks, { id: Date.now(), text: taskText }],
          };
        }
        return project;
      });
      return { ...prev, projects: updatedProjects };
    });
  }

  function startProject() {
    setShowProject((prev) => ({ ...prev, selectedProjectID: null }));
  }

  function addProject(projectData) {
    const newProject = { ...projectData, id: Date.now(), tasks: [] };
    setShowProject((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
      selectedProjectID: newProject.id,
    }));
  }

  function saveProject() {
    setShowProject((prev) => ({ ...prev, selectedProjectID: undefined }));
  }

  function cancelProject() {
    setShowProject((prev) => ({ ...prev, selectedProjectID: undefined }));
  }

  function selectProject(id) {
    setShowProject((prev) => ({ ...prev, selectedProjectID: id }));
  }

  function handleDeleteProject() {
    setShowProject((prev) => ({
      ...prev,
      selectedProjectID: undefined,
      projects: prev.projects.filter(
        (project) => project.id !== prev.selectedProjectID
      ),
    }));
  }

  function handleClearTask(taskId) {
    setShowProject((prev) => {
      const updatedProjects = prev.projects.map((project) => {
        if (project.id === prev.selectedProjectID) {
          // Remove the specific task by filtering
          return {
            ...project,
            tasks: project.tasks.filter((task) => task.id !== taskId),
          };
        }
        return project;
      });
      return { ...prev, projects: updatedProjects };
    });
  }
  

  const selectedProject = showProject.projects.find(
    (project) => project.id === showProject.selectedProjectID
  );

  let whatToShow;
  if (showProject.selectedProjectID === null) {
    whatToShow = (
      <ProjectCreated cancel={cancelProject} onAdd={addProject} save={saveProject} />
    );
  } else if (showProject.selectedProjectID === undefined) {
    whatToShow = <EmptyPage clicked={startProject} />;
  } else {
    whatToShow = (
      <SelectedProject
        project={selectedProject}
        deleteBtn={handleDeleteProject}
        onAdd={handleAddNewTask}
        onClearTask={handleClearTask}
      />
    );
  }

  return (
    <>
      <Sidebar clicked={startProject} selected={selectProject} projects={showProject.projects} />
      {whatToShow}
    </>
  );
}

export default App;

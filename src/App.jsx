import { useState } from 'react';
import NewProject from './components/NewProject';
import NoProjectSelected from './components/NoProjectSelected';
import ProjectsSidebar from './components/ProjectsSidebar';
import SelectedProject from './components/SelectedProject';

function App() {
  const [projectsState, setProjectsState] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  function handleAddTask(text) {
    setProjectsState((prevState) => {
      const taskId = Math.random();
      const newTask = {
        text: text,
        projectId: prevState.selectedProjectId,
        id: taskId,
      };

      return {
        ...prevState,
        tasks: [newTask, ...prevState.tasks,],
      };
    });
  }

  function handleDeleteTask(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter((task) => task.id !== id),
      };
    });
  }

  function handleCancelAddProject() {
    setProjectsState((prevState) => {
      console.log("CANCEL")
      return {
        ...prevState,
        selectedProjectId: undefined,
      };
    });
  }

  function handleStartAddNewProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectId: null,
      };
    })
  };

  function handleSelectProject(id) {

    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  }

  function handleAddNewProject(newPrj) {
    const genId = crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    const newProject = { ...newPrj, id: genId, };

    setProjectsState(prevState => {
      return {
        ...prevState,
        projects: [...prevState.projects, newProject],
        selectedProjectId: undefined,
      };
    })
  };

  function handleDeleteProject() {

    setProjectsState((prevState) => {
      const prevSelectedProjectId = prevState.selectedProjectId;
      if (prevState.tasks.length > 0 && prevSelectedProjectId) {
        for (const task of prevState.tasks) {
          console.log("task: ", task);
          console.log("prevSelectedProjectId: ", prevSelectedProjectId);
          if (task.projectId === prevSelectedProjectId) {
            handleDeleteTask(task.id)
          }
        }
      }
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId
        ),
      };
    });
  }

  const selectedProject = projectsState.projects.find(
    (elem) => elem.id === projectsState.selectedProjectId
  );

  let content = (
    <SelectedProject
      project={selectedProject}
      onDelete={handleDeleteProject}
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
      tasks={projectsState.tasks}
    />
  );

  if (projectsState.selectedProjectId === null) {
    content = <NewProject onAddProj={handleAddNewProject} onCancelProj={handleCancelAddProject} />
  } else if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddNewProject={handleStartAddNewProject} />
  }


  return (
    <main className='h-screen my-4 flex gap-8'>
      <ProjectsSidebar onStartAddNewProject={handleStartAddNewProject}
        onSelectProject={handleSelectProject}
        projects={projectsState.projects}
        selectedProjectId={projectsState.selectedProjectId} />
      {content}
    </main>
  );
}

export default App;

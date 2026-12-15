import { useState } from 'react';
import NewProject from './components/NewProject';
import NoProjectSelected from './components/NoProjectSelected';
import ProjectsSidebar from './components/ProjectsSidebar';

function App() {
  const [projectsState, setProjectsState] = useState({
    selectedProject: undefined,
    projects: []
  });

  function handleStartAddNewProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProject: null,
      };
    })
  };

  function handleAddNewProject(newPrj) {
    const newProject = {
      ...newPrj,
      id: Math.random()
    }

    setProjectsState(prevState => {
      return {
        ...prevState,
        projects: [...prevState.projects, newProject],
        selectedProject: undefined,
      };
    })
  };

  let content;

  if (projectsState.selectedProject === null) {
    content = <NewProject onAddProj={handleAddNewProject} />
  } else if (projectsState.selectedProject === undefined) {
    content = <NoProjectSelected onStartAddNewProject={handleStartAddNewProject} />
  } else {

  }


  return (
    <main className='h-screen my-4 flex gap-8'>
      <ProjectsSidebar onStartAddNewProject={handleStartAddNewProject} projects={projectsState.projects} />
      {content}
    </main>
  );
}

export default App;

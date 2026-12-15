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

  let content;

  if (projectsState.selectedProject === null) {
    content = <NewProject />
  } else if (projectsState.selectedProject === undefined) {
    content = <NoProjectSelected onStartAddNewProject={handleStartAddNewProject} />
  } else {

  }


  return (
    <main className='h-screen my-4 flex gap-8'>
      <ProjectsSidebar onStartAddNewProject={handleStartAddNewProject} />
      {content}
    </main>
  );
}

export default App;

import Button from './Button';

const ProjectsSidebar = ({ onStartAddNewProject, onSelectProject, projects, selectedProjectId }) => {

    return (<aside className='w-1/3 md:w-72 px-8 py-16 bg-stone-900 text-stone-50 rounded-r-xl'>
        <h2 className='mb-8 font-bold uppercase md:text-xl text-stone-200'>Your projects</h2>
        <div>
            <Button onClick={onStartAddNewProject}>+ Add project</Button>
        </div>
        <ul className='mt-8'>

            {projects.map(prj => {
                let cssClasses = "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800";
                console.log(prj.id, selectedProjectId)
                if (prj.id === selectedProjectId) {
                    cssClasses += ' bg-stone-800 text-stone-200'
                } else {
                    cssClasses += ' text-stone-400'
                }
                return (<li key={prj.id}>
                    <button onClick={() => onSelectProject(prj.id)} className={cssClasses}>{prj.title}</button>
                </li>);

            })}
        </ul>
    </aside>);
}
export default ProjectsSidebar;
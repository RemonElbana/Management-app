import NewTask from "./AddTasks";

export default function SelectedProject({ project, deleteBtn, onAdd , onClearTask }) {
    const formattedTime = new Date(project.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    return (
        <section className="w-4/5 flex flex-col items-center justify-center">
        <article className="w-4/5">
            <div className="flex justify-between items-center">
            <h1 className="text-5xl uppercase font-bold text-neutral-950">{project.title}</h1>
            <button onClick={deleteBtn} className="bg-yellow-950 text-orange-200 rounded-md py-3 px-4 text-xl hover:bg-yellow-900 hover:text-orange-100">
                Delete
            </button>
            </div>
            <p className="text-3xl font-bold py-3 text-stone-400 mb-10">{formattedTime}</p>
            <p className="text-2xl font-bold py-3 text-stone-600">{project.description}</p>
        </article>
        <NewTask add={onAdd} tasks={project.tasks} clearTask={onClearTask} />
        </section>
    );
    }

export  default function Sidebar( {clicked , projects , selected , selectedProjectId } ) {

    return (
        <section className=" h-5/6 bg-black w-1/5 z-10 rounded-tr-2xl p-7 self-end relative  overflow-clip" >
            <h2 className="text-4xl font-bold pt-20 text-white  " >YOUR PROJECTS</h2>
            <button onClick={ () => { clicked()} } className=" bg-yellow-950 text-orange-200 py-3 px-4 mb-12 mt-12 rounded-md text-xl hover:bg-yellow-900 hover:text-orange-100" >+ Add Project</button>
            <div className="relative h-3/5 overflow-y-auto" >
                <article id="projectsSection" >
                    {projects.map(newProjectModal => {
                        let cssClasses = 'hover:bg-stone-900 text-xl cursor-pointer p-2 my-2 w-3/4 rounded-md'
                        if (newProjectModal.id === selectedProjectId ) {
                            cssClasses+= ' bg-red-800 text-orange-100'
                        } else {
                            cssClasses += ' text-orange-200 bg-stone-950'
                        }
                        return (
                            <div 
                                key={newProjectModal.id}  
                                onClick={() => {selected(newProjectModal.id)}} 
                                className={cssClasses}
                            >
                                {newProjectModal.title}
                            </div>
                            )
                    } )}
                </article>
            </div>
        </section>
    )
}

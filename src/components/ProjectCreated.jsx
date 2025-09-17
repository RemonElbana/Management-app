import { useState, useRef } from 'react';

export default function ProjectCreated( {cancel , onAdd , save } ) {
    let inputContainers = 'w-full flex flex-col gap-y-1 rounded-md p-2';
    let inputsClasses = 'p-4 text-xl bg-gray-200 mb-8 rounded-sm border-b-2 border-gray-300 focus:border-gray-500 focus:outline-none';
    let titleClasses = 'text-2xl mb-1 text-orange-950 font-bold text-neutral-950';
    let cancelClasses = 'text-xl font-bold bg-transparent py-2 px-3 border border-orange-950 rounded-md text-orange-950 w-24 bg-white';
    let saveClasses = 'text-xl font-bold py-2 px-3 border border-yellow-950 rounded-md text-white bg-yellow-950 w-24 hover:bg-yellow-900 hover:text-orange-100 ';

    const [error, setError] = useState('');

    const projectTitle = useRef();
    const projectDescription = useRef();
    const projectDueDate = useRef();

    function dataCollected() {
        const title = projectTitle.current.value;
        const description = projectDescription.current.value;
        const dueDate = projectDueDate.current.value;

        if( !title.trim() || !description.trim() || !dueDate.trim() ) {
            setError('Title , Description and DueDate are required.');
            console.log(inputsClasses)
            return;
        } else {
            onAdd({
                title: title,
                description: description , 
                dueDate : dueDate 
            })
            save()
        }
    }


    return (
        <section className="min-h-screen flex justify-center items-center flex-col gap-y-6 w-4/5">
            <div className="w-3/4">
                <article id="top" className="flex justify-end gap-x-4 mb-6 ">
                    <button id="cancel" onClick={cancel} className={cancelClasses}>Cancel</button>
                    <button id="save" onClick={()=> {dataCollected()}} className={saveClasses} >Save</button>
                </article>
                <article id="bottom">
                    <div id="title" className={inputContainers}>
                        <label className={titleClasses} htmlFor="titleInput">TITLE</label>
                        <input type="text" id="titleInput" ref={projectTitle} className={inputsClasses} placeholder="Project Title" />
                    </div>
                    <div id="description" className={inputContainers}>
                        <label className={titleClasses} htmlFor="descriptionInput">DESCRIPTION</label >
                        <textarea  type="text" id="descriptionInput" ref={projectDescription} className={`${inputsClasses } min-h-44 `} placeholder="Project Description"  />
                    </div>
                    <div id="dueDate" className={inputContainers}>
                        <label className={titleClasses} htmlFor="dueDate">DUE DATE</label>
                        <input type="date" className={inputsClasses} ref={projectDueDate} id="dueDate" />
                    </div>
                    {error && <p className="text-red-500">{error}</p>}
                </article>
            </div>
        </section>
    );
}

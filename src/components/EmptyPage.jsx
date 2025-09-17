import emptyImg from '../assets/no-projects.png'

export default function EmptyPage( {clicked} ) {
    return (
        <div className="flex justify-center flex-col w-4/5 items-center h-screen ">
            <img src={emptyImg} alt="empty projects" className="w-32" />
            <h1 className="text-4xl font-bold mt-8 text-neutral-950 ">No Project Selected</h1>
            <p className='mt-8 text-2xl text-neutral-800 ' >Select a Project or Start with a new One</p>
            <button onClick={clicked} className='mt-12 bg-yellow-950 text-orange-200 rounded-md py-3 px-4 text-xl hover:bg-yellow-900 hover:text-orange-100' >Create New Project</button>
        </div>
    );
}
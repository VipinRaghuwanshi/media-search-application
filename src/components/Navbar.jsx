import { Link } from "react-router-dom"
const Navbar = () => {
    return (
        <div className='flex justify-between items-center py-6 px-10 bg-[var(--c2)]'>
            <h1 className="text-2xl font-bold tracking-wide text-white cursor-pointer">
                Media<span className="text-blue-400">Search</span>
            </h1>

            <div className='flex gap-5 items-center'>
                <Link className="text-base font-medium active:scale-95 bg-white text-slate-800 rounded-lg px-5 py-2.5 transition-all duration-300 hover:bg-gray-100 hover:shadow-md" to='/'>
                    Search
                </Link>

                <Link className="text-base font-medium active:scale-95 bg-white text-slate-800 rounded-lg px-5 py-2.5 transition-all duration-300 hover:bg-gray-100 hover:shadow-md" to='/collection'>
                    Collection
                </Link>
            </div>

        </div>
    )
}

export default Navbar
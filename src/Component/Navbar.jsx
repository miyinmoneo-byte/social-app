import { Link } from "react-router";

function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200 px-4 py-2.5 dark:bg-white-800">
       <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-gray-800 dark:text-black">Social App</Link>

        <div   className="flex items-center gap-2">
            <Link to="/" className="text-gray-700 px-3 py-2 text-sm font-medium hover:text-pink-900" >Home</Link>
           
            <Link to="/login" className="text-gray-700 px-3 py-2 text-sm font-medium hover:text-pink-900">Login</Link>
          
            <Link to="/register" className="bg-blue-600 text-white px-3 py-2 text-sm font-medium hover:bg-blue-700">Register</Link>   
        </div>
       </div>
        </nav>
    );
}
export default Navbar;
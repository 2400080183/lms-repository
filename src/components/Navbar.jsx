import { BookOpen, User, ArrowRight, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between mx-6 my-4 rounded-2xl"
            style={{ height: 'var(--nav-height)' }}>
            <Link to="/" className="flex items-center gap-2 no-underline text-gray-900">
                <div className="bg-primary p-2 rounded-xl text-white">
                    <BookOpen size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight">NovaLMS</span>
            </Link>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 border-none bg-transparent cursor-pointer flex items-center justify-center"
                >
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
                <Link to="/login" className="text-gray-600 hover:text-primary transition-colors no-underline font-medium px-4">Log in</Link>
                <Link to="/register" className="btn-primary no-underline text-white">
                    Register Now <ArrowRight size={18} />
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;

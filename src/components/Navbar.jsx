import { Link, NavLink, useLocation } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

export default function Navbar() {
  const { readList, wishlist } = useBooks();
  const totalBooks = readList.length + wishlist.length;
  const location = useLocation();

  return (
    <nav className="navbar bg-white border-b border-[#E8E8E8] sticky top-0 z-50 px-4 md:px-8 lg:px-16 py-3 shadow-sm">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#1313AA] rounded-lg flex items-center justify-center">
            <i className="fa-solid fa-book-open text-white text-base"></i>
          </div>
          <span className="font-playfair text-xl font-bold text-[#131313]">BookVibe</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-[#1313AA] font-semibold' : 'text-[#636363] hover:text-[#131313]'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/listed-books"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${isActive ? 'text-[#1313AA] font-semibold' : 'text-[#636363] hover:text-[#131313]'}`
            }
          >
            Listed Books
            {totalBooks > 0 && (
              <span className="bg-[#1313AA] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center leading-none">
                {totalBooks}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/pages-to-read"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-[#1313AA] font-semibold' : 'text-[#636363] hover:text-[#131313]'}`
            }
          >
            Pages To Read
          </NavLink>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/listed-books" className="btn-accent-custom text-sm py-2 px-5">
            Sign In
          </Link>
          <Link to="/" className="btn-outline-custom text-sm py-2 px-5">
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-sm">
            <i className="fa-solid fa-bars text-[#131313] text-lg"></i>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white rounded-xl shadow-xl z-[100] mt-3 w-52 p-3 border border-[#E8E8E8]">
            <li>
              <NavLink to="/" className="py-2 font-medium text-[#131313]">
                <i className="fa-solid fa-house"></i> Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/listed-books" className="py-2 font-medium text-[#131313]">
                <i className="fa-solid fa-list"></i> Listed Books
                {totalBooks > 0 && (
                  <span className="bg-[#1313AA] text-white text-xs rounded-full px-1.5 py-0.5">{totalBooks}</span>
                )}
              </NavLink>
            </li>
            <li>
              <NavLink to="/pages-to-read" className="py-2 font-medium text-[#131313]">
                <i className="fa-solid fa-chart-bar"></i> Pages To Read
              </NavLink>
            </li>
            <div className="divider my-1"></div>
            <li>
              <Link to="/listed-books" className="btn-accent-custom text-sm text-center">Sign In</Link>
            </li>
            <li className="mt-2">
              <Link to="/" className="btn-outline-custom text-sm text-center">Sign Up</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

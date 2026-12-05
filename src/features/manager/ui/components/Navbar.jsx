import React from 'react'
import {LogOut} from 'lucide-react'
import logout from '../../../auth/api/logout'
import useAuth from '../../../auth/hook/useAuth'
import { removePassword } from '../../../auth/state/authSlice'
import { NavLink,useNavigate } from 'react-router'

const Navbar = () => {
  let {dispatch} = useAuth();

  let navigate = useNavigate()

  const handleLogout =async ()=>{
    
    await logout();
    dispatch(removePassword());
    alert("Logged out successfullt!")

    }
return (
  //<nav className="w-full bg-[#FFFDD0] px-4 py-3 text-[#2C2C2C] shadow-md sm:px-6 sm:py-4">
    <nav className="sticky top-0 z-50 w-full bg-[#FFFDD0] px-4 py-3 text-[#2C2C2C] shadow-md sm:px-6 sm:py-4">

    <div className="mx-auto flex max-w-7xl items-center justify-between">

      {/* Logo */}
      <div className="text-xl font-bold sm:text-2xl">
        Password
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-4 text-sm sm:gap-8 sm:text-base md:gap-12">

        <li className="cursor-pointer transition hover:font-bold">
          Home
        </li>

        <li
          onClick={() => navigate("/home/Admin")}
          className="cursor-pointer whitespace-nowrap transition hover:font-bold"
        >
          Show Passwords
        </li>

        {/* Logout */}
        <li>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout"
            title="Logout"
            className="flex items-center justify-center rounded-lg p-2 transition hover:bg-amber-200"
          >
            <LogOut size={21} />
          </button>
        </li>

      </ul>
    </div>
  </nav>
);
}

export default Navbar

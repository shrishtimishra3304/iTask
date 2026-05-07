import React from 'react'
import { CheckSquare } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-cyan-400 shadow-sm px-8 py-4">
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-slate-800 cursor-pointer">
          <CheckSquare className="w-7 h-7 text-indigo-500" />
          <span>iTask</span>
        </div>

        {/* Nav Links */}
        <div className="flex gap-8 text-lg text-slate-700">
          <button className="hover:font-bold transition-all duration-200">
            Home
          </button>

          <button className="hover:font-bold transition-all duration-200">
            Your Tasks
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;
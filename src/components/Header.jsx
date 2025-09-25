import React from 'react'
import { FiSearch } from 'react-icons/fi'
// Make sure there is NO import for 'logo.svg' here

export default function Header({ onSearch }){
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* This is the correct way to link to an image in the public folder */}
          <img src="/assets/logo.svg" alt="Wanderly logo" className="w-10 h-10" />
          <div>
            <h1 className="text-lg font-semibold">Wanderly</h1>
            <p className="text-xs text-slate-500">Curated travel experiences</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input aria-label="search destinations" placeholder="Search destinations, e.g., Jaipur" onChange={(e)=>onSearch(e.target.value)} className="pl-10 pr-4 py-2 rounded-lg border w-72 focus:outline-none focus:ring-2 focus:ring-orange-300" />
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" aria-hidden />
          </div>
          <nav aria-label="user navigation">
            <button className="btn-sm hidden md:inline-flex">Sign in</button>
          </nav>
        </div>
      </div>
    </header>
  )
}
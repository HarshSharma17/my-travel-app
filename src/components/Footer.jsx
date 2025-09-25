import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 py-8 text-sm text-slate-500">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3"><img src="/assets/logo.svg" alt="Wanderly" className="w-8 h-8" /> <div>© {new Date().getFullYear()} Wanderly</div></div>
        <div>Made with ❤️ for the college hackathon — accessibility & performance in mind.</div>
      </div>
    </footer>
  )
}
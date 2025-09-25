import React from 'react'
import { motion } from 'framer-motion'

export default function Hero({ onExplore }){
  return (
    <section className="bg-gradient-to-r from-orange-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h2 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.1}} className="text-4xl md:text-5xl font-extrabold leading-tight">Travel like an explorer, plan like a pro.</motion.h2>
          <p className="mt-4 text-slate-600">Discover handpicked destinations, local guides and experiences designed for memorable trips.</p>

          <div className="mt-6 flex gap-3">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} onClick={onExplore} className="btn-primary">Explore destinations</motion.button>
            <button className="btn-ghost">See awards</button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="bg-white/50 p-3 rounded-lg text-center">
              <div className="text-sm text-slate-500">Experiences</div>
              <div className="font-semibold">1.2k+</div>
            </div>
            <div className="bg-white/50 p-3 rounded-lg text-center">
              <div className="text-sm text-slate-500">Partners</div>
              <div className="font-semibold">80+</div>
            </div>
            <div className="bg-white/50 p-3 rounded-lg text-center">
              <div className="text-sm text-slate-500">Avg Rating</div>
              <div className="font-semibold">4.7</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src="/assets/hero.jpg" alt="island getaway" className="w-full h-72 object-cover" />
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 p-3 rounded-lg shadow-md">
            <div className="text-sm">Featured: <strong>Island Getaway</strong></div>
            <div className="text-xs text-slate-500">Starting ₹12,000/night</div>
          </div>
        </div>
      </div>
    </section>
  )
}
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BookingModal({ open, item, onClose }){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />
      <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.9, opacity:0}} className="relative bg-white rounded-2xl p-6 max-w-lg mx-4">
        <button onClick={onClose} className="absolute top-3 right-3 text-slate-500">✕</button>
        <h3 className="text-xl font-semibold">Book: {item.name}</h3>
        <p className="text-sm text-slate-500 mt-2">A simple booking mock to show interactions. Integrate payments/availability API for production.</p>

        <form className="mt-4 grid grid-cols-1 gap-3">
          <label className="text-sm">Full name <input required className="input" /></label>
          <label className="text-sm">Email <input type="email" required className="input" /></label>
          <div className="flex gap-3">
            <label className="text-sm flex-1">Check-in <input type="date" className="input" /></label>
            <label className="text-sm flex-1">Nights <input type="number" min="1" defaultValue={1} className="input" /></label>
          </div>
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
            <button className="btn-primary">Confirm booking</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
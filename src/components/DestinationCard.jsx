import React from 'react'
import { motion } from 'framer-motion'
import { FiMapPin } from 'react-icons/fi'

export default function DestinationCard({ item, onBook }){
  return (
    <motion.article whileHover={{ y: -6 }} className="bg-white rounded-2xl shadow-sm overflow-hidden border">
      <img src={item.img} alt={item.name} loading="lazy" className="w-full h-44 object-cover" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-xs text-slate-500">{item.location}</p>
          </div>
          <div className="text-right">
            <div className="font-semibold">₹{item.priceFrom}</div>
            <div className="text-xs text-slate-400">from/night</div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <FiMapPin /> {item.type}
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 text-orange-700 px-2 rounded-md text-sm">{item.rating} ★</div>
            <button onClick={()=>onBook(item)} className="btn-sm">Book</button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
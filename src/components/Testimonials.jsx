import React, { useEffect, useState } from 'react'

export default function Testimonials(){
  const items = [
    { id:1, text:"Best trip of my life — amazing curation!", name:"Priya" },
    { id:2, text:"The guide recommended hidden gems. 10/10.", name:"Ankit" },
    { id:3, text:"Elegant UI and great performance.", name:"Lina" }
  ]
  const [idx, setIdx] = useState(0)
  useEffect(()=>{
    const t = setInterval(()=> setIdx(i => (i+1)%items.length), 4000)
    return ()=>clearInterval(t)
  }, [])
  return (
    <div className="mt-10">
      <h4 className="text-lg font-semibold">What travelers say</h4>
      <div className="mt-4">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-slate-700">"{items[idx].text}"</p>
          <div className="mt-3 text-sm text-slate-500">— {items[idx].name}</div>
        </div>
      </div>
    </div>
  )
}
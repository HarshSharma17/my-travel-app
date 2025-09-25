import React, { useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DestinationCard from './components/DestinationCard'
import BookingModal from './components/BookingModal'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import DESTINATIONS from './data/destinations'
import useDebounce from './utils/useDebounce'

export default function App(){
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 300)
  const [filter, setFilter] = useState('all')
  const [booking, setBooking] = useState({ open:false, item:null })

  const list = useMemo(()=>{
    return DESTINATIONS.filter(d => (filter==='all' || d.type===filter) && (d.name.toLowerCase().includes(debounced.toLowerCase()) || d.location.toLowerCase().includes(debounced.toLowerCase())))
  }, [debounced, filter])

  function openBooking(item){ setBooking({ open:true, item }) }
  function closeBooking(){ setBooking({ open:false, item:null }) }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onSearch={setQuery} />
      <main>
        <Hero onExplore={() => window.scrollTo({top:700, behavior:'smooth'})} />

        <section className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Popular Destinations</h2>
            <div className="flex items-center gap-3">
              <select value={filter} onChange={(e)=>setFilter(e.target.value)} className="input">
                <option value="all">All types</option>
                <option value="heritage">Heritage</option>
                <option value="beach">Beach</option>
                <option value="culture">Culture</option>
                <option value="roadtrip">Roadtrip</option>
              </select>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {list.map(item => (
              <DestinationCard key={item.id} item={item} onBook={openBooking} />
            ))}
          </div>

          <BookingModal open={booking.open} item={booking.item} onClose={closeBooking} />

          <Testimonials />
        </section>

      </main>
      <Footer />
    </div>
  )
}
import Link from 'next/link'
import React from 'react'

const Hero = () => {
  return (
    <div className='bg-white text-blue-950 w-full flex flex-col items-center justify-evenly gap-2 text-center p-4 border-b-1'>
            <div >
                <h2 className='text-4xl p-4'><b>Abubakar Ibrahim Gambo</b></h2>
            </div>

            <div className='font-sans p-2'>
                <p><b>Fullstack Developer</b> building reliable and scalable <b>digital product</b> </p>
                <p className='text-gray-600 font-semibold'>Focused on craeting practical solutions for businesses and mission-driven Organisations. </p>
            </div>
            <div className='flex gap-2 p-4'>
                <button className='border bg-blue-950 text-white p-2 rounded-2xl font-medium transition-transform duration-150 hover:scale-95 '>
                  <Link href='/myProject'>View Projects</Link>
                </button>
                <button className='border text-blue-950 bg-white p-2 rounded-2xl font-medium transition-transform duration-150 hover:scale-95 '>
                  <Link href='/contact'>Contact Me </Link>
                </button>
            </div>
            <div>
                <p className='text-gray-600 font-light '>Based in Nigeria <b>.</b> Available for Opportunities</p>
            </div>
        
    </div>
  )
}

export default Hero
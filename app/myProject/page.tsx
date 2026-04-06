import { Project } from '@/data/projets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
        <div className='flex items-center justify-center p-4 border-b-1 border-gray-300'>
          <h2 className='text-4xl text-blue-950 font-semibold p-4'>My projects</h2>
        </div>
        <div className='flex items-center justify-center p-10 text-center'>
          <p className='text-gray-700 text-center'>Here is a selection of my work demonstrating my skills in fullstack development.<br/>
            Click on any for more details</p>
        </div>

        <div className=' flex justify-center'>
        <div className='flex flex-wrap w-4/5  text-blue-950 gap-10 p-5 m-4 items-center justify-center'>
                 {Project.map(proj=>(
                     <div key={proj.id} className='border hover:cursor-default rounded-2xl flex flex-col w-[300px] justify-evenly gap-2 p-4 min-h-[60vh] shadow-[0_4px_12px_rgba(0,0,0,0.3)]  transition-transform duration-150 hover:scale-95 '>
                             <span className='w-full h-[20vh] mb-2 flex items-center justify-center flex-wrap overflow-hidden'>
                               <Image src={proj.image} alt='image' width={3000} height={10} className='max-w-full max-h-full object-fill'/>
                             </span>
                             <h2 className='font-semibold text-xl'>{proj.projName}</h2>
                             <p className='text-gray-700  font-sans pb-3'>{proj.projDesp}</p>
                             <span className='flex items-center justify-between'>
                              <Link href={proj.projRepo} target='_blank'>
                                <button className='border bg-white text-xs font-bold p-2 w-[50%] hover:cursor-pointer'>{proj.Tools} </button>
                              </Link>
                               <button className='border bg-white text-xs font-bold  p-2 hover:cursor-pointer'>Live Demo</button>
                             </span>
                       </div>
                 ))}
                   
               </div>

        </div>
       
    </div>
  )
}

export default page
import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <div className='w-full text-grey-500 p-4 bg-white flex items-center justify-between border-b-1'>
        <div className='text-blue-900 font-bold cursor-default '>
          <Link href="/" className="text-xl font-bold">
            Abubakar
          </Link>
        </div>
        
        <div className='flex items-center gap-5'>
            <span className='hover:text-blue-800 hover:border-b-1 cursor-pointer'>
              <Link href='/myProject'>Project</Link>
            </span>
            <span className='hover:text-blue-800 hover:border-b-1 cursor-pointer'>
              <Link href='/about'>About</Link>
            </span>
            <span className='hover:text-blue-800 hover:border-b-1 cursor-pointer'>
              <Link href='/contact'>Contact</Link>
            </span>

            <a href='/my cv 01.pdf' target='_blank'>
              <button className='border bg-white rounded-2xl text-blue-950 p-2 hover:bg-blue-950 hover:text-white'>
              Resume
              </button>
            </a>
            
        </div>
    </div>

  )
}

export default NavBar
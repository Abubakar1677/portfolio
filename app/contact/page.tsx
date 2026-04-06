import { Facebook, FacebookIcon, GitBranchIcon, LinkIcon, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <div className='flex flex-col items-center justify-evenly gap-3 p-4 border-b-1 border-gray-300'>
        <div className='p-6'>
            <h2 className='text-4xl text-blue-950 font-semibold'>Get In Touch</h2>
        </div>

        <div className='p-4 text-center'>
          <p className='text-gray-600 font-sans p-2 '>Intrested in working together , or have any questions ? </p>
          <p className='text-gray-600 font-sans'>Feel free to reach out ! </p>
        </div>

        <div className='p-4'>
            <a href='mailto:abubakaribrahim5145@hotmail.com' target='_blank'> 
            <button className='border border-blue-950 bg-blue-950 rounded-2xl text-white p-3 font-bold w-40 hover:bg-white hover:text-blue-950  transition-transform duration-150 hover:scale-95'>
              Email Me 
            </button>
             
            </a>
        
        </div>

        <div className='flex gap-2 items-center'>
            <GitBranchIcon/>
            <p className='hover:text-blue-800 cursor-pointer'>
                <a href='https://github.com/Abubakar1677' target='_blank'>
                  GitHub
                </a>
              </p>
        </div>
        <div className='flex gap-2 items-center'>
            <LinkIcon/>
            <p className='hover:text-blue-800 cursor-pointer'>
              <a  href='https://www.linkedin.com/in/abubakar-ibrahim-gambo-1677a86i82g' target='_blank'>
                  LinkedIn
              </a>
            </p>
        </div>
        <div className='flex gap-2 items-center'>
            <MessageCircle/>
            <p className='hover:text-blue-800 cursor-pointer'>
                <a href='https://wa.me/2347016778682' target='_blank'>
                  whatsApp
                </a>
              </p>
        </div>
        <div className='flex gap-2 items-center'>
            <FacebookIcon/>
            <p className='hover:text-blue-800 cursor-pointer'>
                <a href='https://faceboook.com/Abu-tech' target='_blank'>
                  Facebook
                </a>
              </p>
        </div>

         
      </div>
      <div className='flex items-center p-4 justify-center border-b-1 border-gray-300'>
          <p className='text-gray-600 font-light '>Based in Nigeria <b>.</b> Available for Opportunities</p>
      </div>



      
    </div>
  )
}

export default page
import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      {/* about me  */}
      <div className='flex flex-col items-center justify-evenly p-4 text-blue-950 border-b-1 gap-2 '>
        <h2 className='m-2 text-3xl font-semibold cursor-default hover:text-blue-900 hover:border-b-1'>About Me</h2>
        <p className='text-center w-2/3 p-4'>I am a fullstack & developer with background in Economics, passionate and focused on building efficient, user-centered applications.
        abot building impactful and user-centric application . I enjoy turning complex problems into simple, scale solution, and strive to improve my skills as a software engineer.</p>
      </div>

      {/* skills */}
      <div className='flex flex-col gap-4 p-4 text-blue-950  border-b-1 border-gray-300'>
        <div className='p-4 border-b-1 border-gray-300'>
            <h2 className='text-2xl font-semibold '>Skills & Tools </h2>
        </div>
        <div className='flex items-start justify-between p-2 '>
          <div className='p-2 '>
            <h3 className='p-2 font-semibold'>Frontend</h3>
            <p className='p-2 font-sans'>React <b> . </b>  Next.js</p>
            <p className='p-2 font-sans'>Typsript</p>
          </div>
          <div>
            <h3 className='p-2 font-semibold'>Backend</h3>
            <p className='p-2 font-sans'>Node.js  <b> . </b> Express</p>
          </div>
          <div>
            <h3 className='p-2 font-semibold'>Mobile</h3>
            <p className='p-2 font-sans'>React Native</p>
          </div>
          <div>
          <h3 className='p-2 font-semibold'>Tools</h3>
            <p className='p-2 font-sans'>Git <b> . </b>  Firebase</p>
          </div>
          
        </div>
      
      </div>

      {/* education  */}
       <div className='flex flex-col p-4 text-blue-950 border-b-1 gap-2  border-b-1 border-gray-300'>
          <div className='p-4 border-b-1 border-gray-300'>
                <h2 className='text-2xl font-semibold '>Education & Certification </h2>
          </div> 

            <div className='p-2'>
              <li className='p-2'><b>B.Sc. Economics and Development Studies</b> , Federal University Dutse Nigeria</li>
            </div>   
            <p className='p-2 font-semibold'>Professional Development</p>
            <ul>
            <a  href='https://www.freecodecamp.org/certification/abubakar1677/responsive-web-design' target='_blank'>
              <li className='flex items-center gap-4 p-2 cursor-pointer hover:text-blue-800'>FreeCode Camp - Responsive WebDesign Certificate <p>[2023]</p></li>

            </a>
            <a  href='https://www.freecodecamp.org/certification/abubakar1677/javascript-algorithms-and-data-structures' target='_blank'>
                <li className='flex items-center gap-4 p-2 cursor-pointer hover:text-blue-800'>FreeCode Camp - JavaScript and Algorithms Certificate <p>[2023]</p></li>

            </a>

            </ul>

            <div className='flex self-end'>
            <a href='/my cv 01.pdf' target='_blank'>
              <button className='border bg-white rounded-2xl text-blue-950 hover:bg-blue-950 hover:text-white flex  '>
                  <span className='flex items-center gap-3 p-3'>
                    <p>Resume</p>
                    <ArrowRightIcon width={17}/>
                  </span>
                </button>
                </a>
            </div>
        </div>

   </div>
  )
}

export default page
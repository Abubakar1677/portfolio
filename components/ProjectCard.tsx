import { Project } from '@/data/projets'
import { ArrowBigRight, ArrowRightIcon, Facebook, FolderGitIcon, GitBranch } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ProjectCard = () => {
  return (
    <div>
    <div className='w-full flex flex-col items-center justify-evenly p-4 border-b-1'>
      <div className='text-gray-600 font-semibold text-2xl p-4'>Selected Work</div>
        <div className='flex text-blue-950 gap-10 p-5 items-center justify-center'>
          {Project.splice(0,3).map(proj=>(
              <div key={proj.id} className='border hover:cursor-default rounded-2xl flex flex-col w-[25%] justify-between gap-2 p-4 h-[50vh]  '>
                      <span className='w-full h-[20vh] mb-2 flshadow-[0_4px_12px_rgba(0,0,0,0.3)]  transition-transform duration-150 hover:scale-95ex items-center justify-center flex-wrap overflow-hidden'>
                        <Image src={proj.image} alt='image' width={3000} height={10} className='max-w-full max-h-full object-fill'/>
                      </span>
                      <h2 className='font-semibold text-xl'>{proj.projName}</h2>
                      <p className='text-gray-700  font-sans pb-3'>{proj.projDesp}</p>
                      <span className='flex items-center justify-between'>
                        <button className='border bg-white text-xs font-bold p-2 w-[50%] hover:cursor-pointer'>{proj.Tools} </button>
                        <button className='border bg-white text-xs font-bold  p-2 hover:cursor-pointer'>Live Demo</button>
                      </span>
                </div>
          ))}
            
        </div>

        <Link href='/myProject'>
            <div className='flex items-center gap-2 text-blue-600 hover:text-blue-950 cursor-pointer p-4 '>
                <p >View all Projects  </p>
                <ArrowRightIcon/> 
              </div>
        </Link>

    </div>

    {/* for about  */}
    <div className='flex flex-col items-center justify-evenly p-4 text-blue-950 border-b-1 gap-2 '>
      <h2 className='m-2 text-3xl font-semibold cursor-default hover:text-blue-900 hover:border-b-1'>About Me</h2>
      <p className='text-center w-2/3 p-4'>I am a fullstack & developer with background in Economics, passionate abot building impactful and user-centric application . i enjoyed solving real-world problems through technology and creating solution for financial  and community-based projects</p>
      
      <Link href='/about'>
          <div className='flex items-center gap-2 text-blue-600 hover:text-blue-950 cursor-pointer p-4 '>
                <p >View all</p>
                <ArrowRightIcon/> 
            </div>
        </Link>

    </div>

    {/* edu &Qual */}
    <div className='flex flex-col items-center justify-evenly p-4 text-blue-950 border-b-1 gap-2 '>
      <h2 className='text-3xl font-semibold  cursor-default hover:text-blue-900 hover:border-b-1'>Education & Certifications</h2>
      <p className='font-semibold p-4 '>B.Sc. Economics and Development Studies , Federal University Dutse</p>
      <p className='font-semibold'>Professional Development</p>
      
      <ul>
            <a  href='https://www.freecodecamp.org/certification/abubakar1677/responsive-web-design' target='_blank'>
              <li className='flex items-center gap-4 p-2 cursor-pointer hover:text-blue-800'>FreeCode Camp - Responsive WebDesign Certificate <p>[2023]</p></li>

            </a>
            <a  href='https://www.freecodecamp.org/certification/abubakar1677/javascript-algorithms-and-data-structures' target='_blank'>
                <li className='flex items-center gap-4 p-2 cursor-pointer hover:text-blue-800'>FreeCode Camp - JavaScript and Algorithms Certificate <p>[2023]</p></li>

            </a>

            </ul>
        <Link href='/myProject'>
          <div className='flex items-center gap-2 text-blue-600 hover:text-blue-950 cursor-pointer p-4 '>
              <p >View all</p>
              <ArrowRightIcon/> 
           </div>  
          </Link> 

         </div>
        {/* get in tourch */}
        <div className='flex flex-col items-center justify-evenly p-4 text-blue-950 border-b-1 gap-2 '>
          <h2 className='text-3xl font-semibold cursor-default hover:text-blue-900 hover:border-b-1'>Get In Touch</h2>
          <p className='text-gray-500 p-4'>Open to on site, remote work and freelance opportunities .Let's Connect ! </p>
         <span className='flex items-center gap-3 p-4'>
          <a href='mailto:abubakaribrahim5145@hotmail.com' target='_blank'> 
            <button className='border bg-blue-950 rounded-2xl p-4 text-white font-semibold'>Email Me </button>
          </a>
          <a href='https://github.com/Abubakar1677' target='_blank'>
              <button className='border rounded-2xl bg-blue-950 text-white'><GitBranch/></button>
          </a>
          <a>
            <button  className='border rounded-2xl bg-blue-950 text-white'><Facebook/></button>

          </a>
         </span>
          
        </div>
        

    </div>
  )
}

export default ProjectCard
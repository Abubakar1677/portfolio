import { Copyright } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className='flex items-center justify-center p-4 gap-3 text-blue-950'>
          <span> <Copyright width={20}/> </span>
          <p> 2026 Abubakar Ibrahim</p>
        </div>
    </div>
  )
}

export default Footer
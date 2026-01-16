import React from 'react'
import Image from 'next/image'
import logo from '../../public/logo.png'

export default function Badge() {
  return (
    <div className='fade-in-up w-full sm:w-auto flex flex-row gap-8 items-center justify-center rounded-full bg-white px-6 sm:px-10 py-3'>
        <Image 
        src={logo}
        alt='Logo'
        width={40}
        height={60}
        className='hidden md:block'/>
        <p className='uppercase text-[12px] sm:text-xl lg:text-2xl font-extrabold'>Créer un site web <span className='underline underline-offset-4 decoration-3'>vraiment</span> unique</p>
    </div>
  )
}

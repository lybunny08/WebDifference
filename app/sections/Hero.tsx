import React from 'react'
import GreenText from '../components/GreenText'
import Badge from '../components/Badge'
import Image from 'next/image'
import clic from '../../public/cliqueici.png'
import { CalendarDays,ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <div className="pt-24 flex flex-col items-center text-center gap-6 sm:gap-8 ">
        <Badge></Badge>
        <h1 className='fade-in-up max-w-208 text-white tracking-tight font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl'>
            Votre <GreenText>site</GreenText> doit <GreenText>donner envie</GreenText> de <GreenText>rester</GreenText>, pas de {" "}
            <span className='line-through decoration-[#1c1c1c] '>
                <GreenText>revenir</GreenText> en <GreenText>arrière</GreenText>
            </span>.
        </h1>
        <p className='fade-in-up max-w-3xl text-white/80 text-md lg:text-xl font-semibold'> 
            Design moderne,<br className='md:hidden' /> SEO solide, Suivi complet : <br /> on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mt-4 sm:w-auto'>
        <div className='relative sm:w-auto'>
            <a
                href="#"
                className=" fade-in-up fade-in-up relative inline-flex items-center justify-center gap-3 px-4 py-3 md:px-8 md:py-4 text-gray-900 text-lg rounded-xl bg-gradient-to-r from-[#71DDAE] via-[#4DC296] to-[#2A9D7A] hover:shadow-[0_0_40px_rgba(113,221,174,0.6)] hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
                <CalendarDays className="w-5 h-5" />
                <span className='font-medium lg:text-lg'>Prendre RDV</span>
            </a>
            <Image
            src={clic}
            alt="Cliquez ici"
            width={180}
            height={140}
            className="fade-in-up-delay-1 absolute pointer-events-none -left-12 -mt-4 hidden md:block"
            />
        </div>

            <a
                href="#"
                className="fade-in-up fade-in-up group relative inline-flex items-center justify-center gap-3 px-4 py-3 md:px-8 md:py-4 font-semibold rounded-xl border-2 border-[#71DDAE] text-[#71DDAE] hover:text-[#1c1c1c] overflow-hidden transition-all duration-300 w-full sm:w-auto"
            >
                <span className="absolute bottom-0 left-0 w-full h-0 bg-[#71DDAE] group-hover:h-full transition-all duration-300 ease-out -z-10"></span>
            
                <span>Découvrir nos projets</span>
                <ArrowDown className="w-5 h-5 transition-all duration-300" />
            </a>
        </div>
    </div>
  )
}

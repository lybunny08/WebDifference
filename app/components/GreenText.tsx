import React,{ReactNode} from 'react'
interface GreenTextProps{
    children: ReactNode
}

export default function GreenText({children}: GreenTextProps) {
  return (
    <span className='text-[#71DDAE] '>{children}</span>
  )
}

'use client'

import { cn } from "@/lib/utils"
import Link from "next/link"

export default function Button(props) {
    const {children,styles} = props
  return (
    <button {...props} className={cn('btn rounded-xl p-2 px-4',styles)}>{children}</button>
  )
}

export function GoBackButton(){
  return <Link
    href="/"
    style={{zIndex:5}}
    className="fixed bottom-4 right-4 bg-blue text-white px-4 py-2 rounded-full text-xs md:text-sm font-medium shadow-lg hover:bg-blue/80 transition-colors dark:bg-white dark:text-black dark:hover:text-white"
  >
    Go Back
  </Link>
}

export function NextButton(props) {
  let {text} = props
return (
  <button {...props} className={` text-white rounded-xl p-4 px-6 md:px-12 transition duration-500 text-sm md:text-xl min-w-[200px] bg-blue disabled:opacity-40 disabled:pointer-events-none`}>{text}</button>
)
}

export function RoundButton1(props){
  let {children,classes,url,fun,bgNone,...rest} = props
  let class_string = `h-8 w-8 flex items-center justify-center mr-2 rounded-full text-sm ${classes} ${bgNone?'bg-none':'bg-gray-400/20'} duration-300 hover:bg-gray-400/40 disabled:pointer-events-none disabled:opacity-50`
  if (url){
      return(
          <Link href={url} className={class_string}>
              {children}
          </Link>
      )
  }
  return(
      <button className={class_string} onClick={fun?fun:null} {...rest} style={{zIndex:4}}>
          {children}
      </button>
  )
}

export function RoundButton(props){
  let {children,classes,url,fun,bgNone,title} = props
  let class_string = `h-10 w-10 flex items-center justify-center mr-2 rounded-full text-sm ${classes} ${bgNone?'bg-none':'bg-gray-400/20'} duration-300 hover:bg-gray-400/40`
  if (url){
      return(
        <Link href={url} className={class_string}>
            {children}
        </Link>
      )
  }
  return(
      <button className={class_string} onClick={fun?fun:null} title={title || ''} style={{zIndex:4}}>
          {children}
      </button>
  )
}

import cut2 from '../assets/cut2.png';
import {useState,useEffect} from 'react';
import { TypeAnimation } from "react-type-animation";
const Hero = () => {
    const [index, setIndex] = useState(0);
    const role = ["Software Engineer", "Web Developer", "AI Enthusiast"];
    useEffect(() => {
        const interval = setInterval(()=>{
            setIndex((prev)=>(prev+1)%role.length);
        },3000);
        return()=>
            clearInterval(interval);
        },[]);
    
    return(
        <>
        <div className="mt-10 flex items-center justify-center gap-6 px-4">
            <div className="hidden md:flex h-[420px] flex-col items-center justify-between py-4">
                <div className="h-20 w-px bg-white/25" />
                <div className="flex flex-col gap-4 text-white/80">
                    <a href="https://www.linkedin.com/in/govind-premchand-5b696527b" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M4.98 3.5C4.98 4.88 3.89 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1 4.98 2.12 4.98 3.5zM.22 8.98H4.8V24H.22V8.98zM8.12 8.98h4.39v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V24h-4.57v-7.31c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.8 1.9-2.8 3.86V24H8.12V8.98z" />
                        </svg>
                    </a>
                    <a href="https://github.com/GovindP-787" target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M12 .5C5.73.5.66 5.63.66 11.95c0 5.05 3.29 9.33 7.86 10.84.58.11.79-.25.79-.56v-2.16c-3.2.71-3.88-1.38-3.88-1.38-.53-1.37-1.3-1.73-1.3-1.73-1.06-.74.08-.73.08-.73 1.17.08 1.8 1.22 1.8 1.22 1.04 1.82 2.73 1.29 3.4.99.11-.77.41-1.29.74-1.59-2.55-.3-5.23-1.29-5.23-5.74 0-1.27.44-2.31 1.17-3.12-.12-.3-.51-1.54.11-3.2 0 0 .96-.31 3.14 1.19.91-.26 1.89-.39 2.86-.4.97.01 1.95.14 2.86.4 2.18-1.5 3.14-1.19 3.14-1.19.62 1.66.23 2.9.11 3.2.73.81 1.17 1.85 1.17 3.12 0 4.46-2.68 5.43-5.24 5.73.42.37.8 1.1.8 2.22v3.29c0 .32.21.68.8.56 4.56-1.51 7.85-5.79 7.85-10.84C23.34 5.63 18.27.5 12 .5z" />
                        </svg>
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M7.5.5h9C20.02.5 23.5 3.98 23.5 8v8c0 4.02-3.48 7.5-7.5 7.5h-9C3.98 23.5.5 20.02.5 16V8C.5 3.98 3.98.5 7.5.5zm0 2A5.51 5.51 0 002 8v8a5.51 5.51 0 005.5 5.5h9A5.51 5.51 0 0022 16V8a5.51 5.51 0 00-5.5-5.5h-9zM12 6.5A5.5 5.5 0 1112 17.5 5.5 5.5 0 0112 6.5zm0 2A3.5 3.5 0 1012 15a3.5 3.5 0 000-7zm6.25-2.63a1.37 1.37 0 110 2.74 1.37 1.37 0 010-2.74z" />
                        </svg>
                    </a>
                    <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M18.9 2H22l-6.78 7.74L23.2 22h-6.8l-5.33-6.92L5 22H1.9l7.3-8.34L.8 2h6.96l4.85 6.34L18.9 2zm-1.2 18h1.72L7.84 3.88H6.01L17.7 20z" />
                        </svg>
                    </a>
                    <a href="mailto:govindpremchand2004@gmail.com" aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M3 5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75V5.25zm2.25-.75A.75.75 0 0 0 4.5 5.25v.63l7.5 5.25 7.5-5.25v-.63a.75.75 0 0 0-.75-.75H5.25zm13.5 3.03-6.78 4.75a1.5 1.5 0 0 1-1.74 0L4.5 7.53v11.22c0 .41.34.75.75.75h13.5c.41 0 .75-.34.75-.75V7.53z" />
                        </svg>
                    </a>
                </div>
                <div className="h-20 w-px bg-white/25" />
            </div>

            <div className="relative w-[1000px] h-[600px]">
                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-b from-white/2 via-white/[0.20] to-transparent p-[1px] border-t border-white/20">

                    <div className="h-full w-full rounded-[29px] bg-gradient-to-b from-white/[0.02] via-[#141313] to-black backdrop-blur-2xl flex items-center justify-between ">
                        <div className = "pl-17 flex flex-col leading-none mb-4 w-[25%]">
                            <div className = "h-[70%] w-[100%]">
                            <h1 className = "text-[100px] text-white uppercase bebas-neue-regular tracking-[-10px] anti-aliasing ">Govind</h1>
                            <h1 className = "text-[100px] text-white uppercase bebas-neue-regular tracking-[-9px]">Premcha<span className="text-transparent [-webkit-text-stroke:1.8px_white] z-0 ">nd</span></h1>
                            
                            </div>
                            <div className = "h-[30%] w-[100%]"> 
                                <TypeAnimation
                    sequence={[
                      "Software Engineer",
                      2000,
                      "Full Stack Developer",
                      2000,
                      "AI Enthusiast",
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="text-[17px] text-white uppercase font-sans whitespace-nowrap"
                  />
                       </div>
                           
                             </div>

                        <div className= "h-full w-[70%] flex justify-end items-end p-0  m-0 ">
                        <img src={cut2} alt="Hero Image" className="w-[780px] h-[670px] p-0 " />
                        </div>
                        
                    </div> 

                </div>
            </div>
        </div>


        </>
    )
}
export default Hero;
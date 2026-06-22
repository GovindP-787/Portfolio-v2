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
       <div className="relative w-[1000px] h-[600px] mx-auto mt-10">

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
        </>
    )
}
export default Hero;
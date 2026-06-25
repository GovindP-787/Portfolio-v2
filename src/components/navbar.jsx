const Navbar = () => {
    return (
        <>
        <nav className ="flex justify-between items-center p-4  ">
            <h1>GP</h1>
            <ul className = "flex gap-5 my-2 px-4 sm:gap-1 sm:my-0 ">
                <a href="#home"><li className = "text-[14px] border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4 roboto-variable ">HOME</li></a>
                <a href="#projects"><li className = "text-[14px] border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4 roboto-variable">PROJECTS</li></a>
                <a href="#skills"><li className = "text-[14px] border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4 roboto-variable">SKILLS</li></a>
                <a href="#about"><li className = "text-[14px] border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4 roboto-variable">ABOUT</li></a>
                <a href="#resume"><li className = "text-[14px] border-b-2 border-transparent  hover:border-white transition-all duration-800 mr-4 roboto-variable">RESUME</li></a>
            </ul>
        </nav>
        </>
    )
}

export { Navbar };
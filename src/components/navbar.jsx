const Navbar = () => {
    return (
        <>
        <nav className ="flex justify-between items-center p-4 ">
            <h1>GP</h1>
            <ul className = "flex gap-5 my-2 px-4">
                <a href="#home"><li className = "text-lg border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4">HOME</li></a>
                <a href="#projects"><li className = "text-lg border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4">PROJECTS</li></a>
                <a href="#skills"><li className = "text-lg border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4">SKILLS</li></a>
                <a href="#about"><li className = "text-lg border-b-2 border-transparent  hover:border-white transition-all duration-800 mx-4">ABOUT</li></a>
                <a href="#resume"><li className = "text-lg border-b-2 border-transparent  hover:border-white transition-all duration-800 mr-4">RESUME</li></a>
            </ul>
        </nav>
        </>
    )
}

export { Navbar };
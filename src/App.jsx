
import './App.css'
import About from './Components/About'
import Contact from './Components/Contact'
import Experience from './Components/Experience'
import Figma from './Components/Figma'
import Hero from './Components/Hero'
import Intro from './Components/Intro'
import Logo from './Components/Logo'
import Navbar from './Components/Navbar'
import Poster from './Components/Poster'
import ProjectTable from './Components/ProjectTable'
import Skills from './Components/Skills'
import UIUX from './Components/UIUX'

function App() {

  return (
    <>
      <Navbar />
      <Intro />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <ProjectTable />
      <Logo />
      <Poster />
      <UIUX />
      <Figma />
      <Contact />
      
    </>
  )
}

export default App

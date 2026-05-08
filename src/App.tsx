import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Portfolio } from './components/Portfolio/Portfolio'
import { Services } from './components/Services/Services'
import { Showreel } from './components/Showreel/Showreel'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showreel />
        <About />
        <Portfolio />
        <Services />
        <Contact />
      </main>
    </>
  )
}

export default App

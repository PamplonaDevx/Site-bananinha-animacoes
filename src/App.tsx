import Header from './components/Header'
import Hero from './sections/Hero'
import Sobre from './sections/Sobre'
import Pacotes from './sections/Pacotes'
import Agenda from './sections/Agenda'
import Galeria from './sections/Galeria'
import Clientes from './sections/Clientes'
import Depoimentos from './sections/Depoimentos'
import Contato from './sections/Contato'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Personagens from './sections/Personagens'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Pacotes />
        <Personagens />
        <Agenda />
        <Galeria />
        <Clientes />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
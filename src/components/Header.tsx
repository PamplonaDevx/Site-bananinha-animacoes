import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Início', href: '#inicio' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Pacotes', href: '#pacotes' },
  { name: 'Personagens', href: '#personagens' },
  { name: 'Agenda', href: '#agenda' },
  { name: 'Galeria', href: '#galeria' },
  { name: 'Contato', href: '#contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-white shadow-md py-2.5'
            : 'bg-white/80 backdrop-blur-md py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            className="text-lg sm:text-xl md:text-2xl font-black tracking-tight"
            onClick={() => setMenuOpen(false)}
          >
            <span className="text-yellow-500">Bananinha</span>
            <span className="text-slate-700"> Animações</span>
          </a>

          {/* Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 xl:px-4 py-2 text-slate-700 font-bold rounded-full hover:bg-yellow-100 hover:text-orange-600 transition-all text-sm xl:text-base"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a
            href="#contato"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-bold rounded-full shadow-lg shadow-orange-500/40"
          >
            Contrate já
          </a>

          {/* Botão menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden relative z-[110] w-11 h-11 flex items-center justify-center rounded-xl bg-yellow-100"
            aria-label="Abrir menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-slate-800 rounded transition-transform duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[7px]' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-slate-800 rounded transition-opacity duration-300 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-slate-800 rounded transition-transform duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Menu mobile FORA do header */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-[90] bg-white pt-20 px-5"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-slate-800 font-bold text-lg py-3.5 px-4 rounded-2xl hover:bg-yellow-50 active:bg-yellow-100"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="mt-4 text-center px-6 py-3.5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-full"
              >
                Contrate já
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 mb-8 sm:mb-10 text-center sm:text-left">
          
          <div className="flex flex-col items-center sm:items-start gap-3">
            <span className="text-lg sm:text-xl font-black">
              <span className="text-yellow-400">Bananinha</span>
              <span className="text-slate-300"> Animações</span>
            </span>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Transformamos sua festa em um mundo mágico com alegria, personagens e muita diversão.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-2">
            <p className="font-bold text-white mb-1">Navegação</p>
            <a href="#inicio" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Início</a>
            <a href="#sobre" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Sobre</a>
            <a href="#pacotes" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Pacotes</a>
            <a href="#personagens" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Personagens</a>
            <a href="#galeria" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Galeria</a>
            <a href="#contato" className="text-slate-400 hover:text-yellow-400 text-sm transition-colors">Contato</a>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-2">
            <p className="font-bold text-white mb-1">Fale conosco</p>
            <a
              href="https://wa.me/5521998268568"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-green-400 text-sm transition-colors"
            >
              (21) 99826-8568
            </a>
            <p className="text-slate-400 text-sm">Todo o Rio de Janeiro</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-5 text-center">
          <p className="text-slate-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} Bananinha Animações — Todos os direitos reservados
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
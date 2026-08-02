import { motion } from 'framer-motion'
import bananinhaImg from '../assets/bananinha.png'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex items-center pt-20 pb-10 sm:pt-22 sm:pb-12 lg:pt-24 lg:pb-14 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-orange-50/40 to-white" />
      <div className="absolute top-10 -left-20 w-64 h-64 sm:w-80 sm:h-80 bg-yellow-200/25 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-72 h-72 sm:w-96 sm:h-96 bg-orange-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-center">
          
          {/* Texto primeiro no mobile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left order-1"
          >
            <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-yellow-100 text-yellow-800 font-bold text-xs sm:text-sm rounded-full mb-4 sm:mb-5">
              Animação para todo tipo de festa
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-slate-800 mb-4 sm:mb-5">
              Sua festa começa{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                aqui!
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-6 sm:mb-7 max-w-md mx-auto lg:mx-0 leading-relaxed">
              O Bananinha leva alegria, personagens e muita diversão até a sua festa.
              A festa chega até você!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6 sm:mb-8">
              <motion.a
                href="#contato"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-6 py-3 sm:px-7 sm:py-3.5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-sm sm:text-base rounded-full shadow-lg shadow-orange-500/30"
              >
                Contrate Já
              </motion.a>

              <motion.a
                href="#pacotes"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-6 py-3 sm:px-7 sm:py-3.5 bg-white text-slate-700 font-bold text-sm sm:text-base rounded-full border-2 border-slate-200"
              >
                Ver Pacotes
              </motion.a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-slate-600 font-medium">Atende todo o RJ</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-yellow-400" />
                <span className="text-slate-600 font-medium">Personagens vivos</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-400" />
                <span className="text-slate-600 font-medium">Resposta rápida</span>
              </div>
            </div>
          </motion.div>

          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 scale-105 bg-gradient-to-t from-yellow-200/30 to-orange-200/15 rounded-full blur-3xl" />
              <motion.img
                src={bananinhaImg}
                alt="Palhaço Bananinha"
                className="relative z-10 w-[220px] sm:w-[300px] md:w-[360px] lg:w-full lg:max-w-lg xl:max-w-xl drop-shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
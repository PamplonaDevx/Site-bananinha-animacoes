import { motion } from 'framer-motion'
import { useRef, useState } from 'react'

import foto1 from '../assets/galeria/foto1.jpg'
import video1 from '../assets/galeria/video1.mp4'
import video2 from '../assets/galeria/video2.mp4'
import video3 from '../assets/galeria/video3.mp4'
import video4 from '../assets/galeria/video4.mp4'
import video5 from '../assets/galeria/video5.mp4'

type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; alt: string }

const media: MediaItem[] = [
  { type: 'video', src: video1, alt: 'Vídeo 1 - Bananinha Animações' },
  { type: 'video', src: video2, alt: 'Vídeo 2 - Bananinha Animações' },
  { type: 'video', src: video3, alt: 'Vídeo 3 - Bananinha Animações' },
  { type: 'image', src: foto1, alt: 'Foto da festa - Bananinha Animações' },
  { type: 'video', src: video4, alt: 'Vídeo 4 - Bananinha Animações' },
  { type: 'video', src: video5, alt: 'Vídeo 5 - Bananinha Animações' },
]

function VideoCard({ src, alt }: { src: string; alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const handlePlayClick = () => {
    const video = videoRef.current
    if (!video) return

    document.querySelectorAll('video').forEach((v) => {
      if (v !== video) {
        v.pause()
        v.currentTime = 0
      }
    })

    video.muted = false
    video.play()
    setPlaying(true)
  }

  return (
    <div className="relative w-full h-full bg-slate-900">
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover object-center"
        playsInline
        preload="metadata"
        controls={playing}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        aria-label={alt}
      />

      {!playing && (
        <button
          type="button"
          onClick={handlePlayClick}
          className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
          aria-label="Reproduzir vídeo"
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#f97316">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  )
}

export default function Galeria() {
  return (
    <section id="galeria" className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 bg-yellow-100 text-yellow-800 font-bold text-xs sm:text-sm rounded-full mb-4">
            Galeria
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black text-slate-800 mb-3">
            Momentos de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              pura alegria
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base lg:text-lg">
            Um pouco do que acontece nas festas com o Bananinha
          </p>
        </motion.div>

        {/* Grade vertical (melhor para vídeos do Instagram) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {media.map((item, i) => (
            <motion.div
              key={item.alt}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-100 shadow-md bg-slate-100"
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              ) : (
                <VideoCard src={item.src} alt={item.alt} />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-10"
        >
          <a
            href="https://instagram.com/bananinhaanimacoes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition-colors text-sm sm:text-base"
          >
            Ver mais no Instagram →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
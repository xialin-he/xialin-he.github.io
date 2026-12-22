import { useCallback, useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiPause, FiPlay } from 'react-icons/fi'

const scenes = [
  {
    mode: 'light',
    file: 'distant-sails',
    description: 'Snow drifts over misty mountains. A fishing boat rocks on the lake in front of two distant sails.',
    sources: [
      ['《远浦归帆图》传牧谿', 'https://commons.wikimedia.org/wiki/File:Returning_Sails_off_Distant_Shore_attributed_to_Muqi_(Kyoto_National_Museum).jpg'],
      ['《寒江独钓图》传马远', 'https://commons.wikimedia.org/wiki/File:Angler_on_a_Wintry_Lake,_by_Ma_Yuan,_1195.jpg']
    ]
  },
  {
    mode: 'dark',
    file: 'mid-autumn-night',
    description: 'Snow falls over a moonlit lake. Moored boats rock gently and moonlight ripples across the water.',
    sources: [['夜色改绘 · 石锐《中秋待月图》', 'https://www.clevelandart.org/art/1973.72']]
  }
]

function Painting({ scene, paused, setPaused }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const path = `/images/lake-motion/${scene.file}`

  const play = useCallback(() => {
    const player = video.current
    if (!player.hasAttribute('src')) player.src = `${path}.mp4`
    player.play().catch(error => {
      if (error.name === 'NotAllowedError') setPaused(true)
    })
  }, [path, setPaused])

  useEffect(() => {
    const player = video.current
    let visible = false
    const update = () => {
      if (visible && !document.hidden && !paused && !failed) play()
      else player.pause()
    }
    // CSS hides the other theme and both videos when the visitor prefers reduced motion.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0
      update()
    })
    observer.observe(player)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      player.pause()
    }
  }, [play, paused, failed])

  const togglePlayback = () => {
    if (paused) play()
    else video.current.pause()
    setPaused(!paused)
  }
  const label = paused ? 'Play landscape animation' : 'Pause landscape animation'

  return (
    <figure className="snow-scroll" data-mode={scene.mode}>
      <div className="scroll-painting" role="img" aria-label={scene.description}
        style={{ backgroundImage: `url(${path}.webp)` }}>
        <video ref={video} className={started && !failed ? 'has-frame' : undefined}
          muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={() => setStarted(true)} onError={() => setFailed(true)} />
      </div>
      <figcaption className="site-width">
        {(started || paused) && !failed && (
          <button type="button" className="landscape-toggle" onClick={togglePlayback}
            aria-label={label} title={label}>
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
        )}
        {scene.sources.map(([title, href]) => (
          <a key={href} className="art-credit" lang="zh" href={href} target="_blank" rel="noopener noreferrer">
            {title}<FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </figcaption>
    </figure>
  )
}

export default function LandscapeScroll() {
  const [paused, setPaused] = useState(false)
  return scenes.map(scene => <Painting key={scene.mode} scene={scene} paused={paused} setPaused={setPaused} />)
}

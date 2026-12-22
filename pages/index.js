import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { FiMail, FiGithub, FiTwitter, FiArrowUpRight } from 'react-icons/fi'
import { IoSchoolOutline } from 'react-icons/io5'
import Layout from '../components/layouts/article'
import PublicationTabs from '../components/publication-tabs'
import VoxelGeoLoader from '../components/voxel-geo-loader'
import VisitorTracker from '../components/visitor-tracker'

const LazyVoxelCat = dynamic(() => import('../components/voxel-geo'), {
  ssr: false,
  loading: () => <VoxelGeoLoader />
})

// ===== NEWS DATA (newest first) =====
const news = [
  {
    date: 'Oct 2026',
    html:
      '🏅 <strong>ContactMimic</strong> won the <strong>Best Paper Award</strong> at the Contact &amp; Learning Workshop, IROS 2026.'
  },
  {
    date: 'Sep 2026',
    html:
      '🏆 <strong>ULTRA</strong> named a <strong>Finalist</strong> for the IROS 2026 Best Paper Award on Mobile Manipulation.'
  },
  {
    date: 'Sep 2026',
    html:
      '<strong>ContactMimic</strong> and <strong>HERO</strong> accepted to <strong>CoRL 2026</strong>.'
  },
  {
    date: 'Jun 2026',
    html:
      '🏅 <strong>InterPrior</strong> won the <strong>Best Poster Award</strong> at the Interactive Physical AI Workshop, CVPR 2026.'
  },
  {
    date: 'Jun 2026',
    html: '<strong>ULTRA</strong> accepted to <strong>IROS 2026</strong> as an Oral.'
  },
  {
    date: 'Apr 2026',
    html: '<strong>InterPrior</strong> selected as a <strong>CVPR 2026 Highlight</strong>.'
  },
  {
    date: 'Sep 2025',
    html: '<strong>SoFar</strong> accepted to <strong>NeurIPS 2025</strong> as a Spotlight.'
  },
  {
    date: 'Aug 2025',
    html: '<strong>AlphaOne</strong> accepted to <strong>EMNLP 2025</strong>.'
  },
  {
    date: 'Jun 2025',
    html:
      '<strong>LCP</strong> and <strong>iDP3</strong> accepted to <strong>IROS 2025</strong> as Orals.'
  },
  {
    date: 'Apr 2025',
    html:
      '<strong>Learning Getting-Up Policies</strong> accepted to <strong>RSS 2025</strong>.'
  },
  {
    date: 'Sep 2024',
    html:
      '<strong>OmniH2O</strong> and <strong>Visual Manipulation with Legs</strong> accepted to <strong>CoRL 2024</strong>.'
  },
  {
    date: 'Aug 2024',
    html: 'Started my Ph.D. in Computer Science at <strong>UIUC</strong>.'
  }
]

const socialLinks = [
  { label: 'Email', href: 'mailto:mulinjiu1129@gmail.com', Icon: FiMail },
  { label: 'GitHub', href: 'https://github.com/mulinjiu', Icon: FiGithub },
  { label: 'Scholar', href: 'https://scholar.google.com/citations?user=-oy5DaIAAAAJ&', Icon: IoSchoolOutline },
  { label: 'Twitter', href: 'https://x.com/Xialin_He', Icon: FiTwitter }
]

const landscapes = [
  {
    mode: 'light',
    image: '/images/distant-sails.webp',
    description: 'A few sails emerge from the mist across open water, with distant mountains along the shore.',
    credit: '《远浦归帆图》传牧谿',
    source: 'https://commons.wikimedia.org/wiki/File:Returning_Sails_off_Distant_Shore_attributed_to_Muqi_(Kyoto_National_Museum).jpg'
  },
  {
    mode: 'dark',
    image: '/images/mid-autumn-night.webp',
    description: 'A pale moon hangs above anchored boats on a blue-black lake framed by distant hills.',
    credit: '夜色改绘 · 石锐《中秋待月图》',
    source: 'https://www.clevelandart.org/art/1973.72'
  }
]

function Portrait() {
  const [alternate, setAlternate] = useState(false)
  return (
    <button type="button" className="portrait" onClick={() => setAlternate(!alternate)}
      aria-label="Alternate profile photo" aria-pressed={alternate}>
      <Image src="/images/profile-main.jpg" alt="Xialin He" width={900} height={1200} priority />
      <Image className="alternate-photo" src="/images/profile-hover.jpg" alt="" width={1200} height={1200} />
    </button>
  )
}

function CatVignette() {
  const frame = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '200px' })
    observer.observe(frame.current)
    return () => observer.disconnect()
  }, [])

  return <div className="cat-vignette" ref={frame} aria-hidden="true">{visible && <LazyVoxelCat />}</div>
}

export default function Page() {
  return (
    <Layout title="Home">
      <section className="folio-hero" aria-labelledby="home-name">
        <div className="site-width hero-inner">
          <Portrait />
          <div className="hero-identity">
            <p className="signature" lang="zh">何夏麟</p>
            <h1 id="home-name">Xialin He</h1>
          </div>
          <div className="hero-details">
            <p className="affiliation">Ph.D. Student in Computer Science<br />
              <a href="https://illinois.edu/">University of Illinois Urbana-Champaign</a>
            </p>
            <div className="social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>
        {landscapes.map(({ mode, image, description, credit, source }) => (
          <figure key={mode} className="snow-scroll" data-mode={mode}>
            <div className="scroll-painting" role="img" aria-label={description}
              style={{ backgroundImage: `url(${image})` }} />
            <figcaption className="site-width">
              <a className="art-credit" lang="zh" href={source} target="_blank" rel="noopener noreferrer">
                {credit}<FiArrowUpRight aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        ))}
      </section>

      <div className="site-width home-content">
        <div className="intro-grid">
          <section className="biography" aria-labelledby="about-title">
            <div className="section-heading"><h2 id="about-title">About</h2><span lang="zh">自述</span></div>
            <p>
              I&apos;m a 3rd year Ph.D. student in Computer Science at{' '}
              <a href="https://illinois.edu/" target="_blank" rel="noopener noreferrer">
                University of Illinois Urbana-Champaign
              </a>{' '}
              supervised by Prof.{' '}
              <a href="https://saurabhg.web.illinois.edu/" target="_blank" rel="noopener noreferrer">
                Saurabh Gupta
              </a>
              .
            </p>
            <p>
              Before that, I earned my bachelor degree at{' '}
              <a href="https://acm.sjtu.edu.cn/home" target="_blank" rel="noopener noreferrer">
                ACM Honors Class
              </a>
              ,{' '}
              <a href="https://en.sjtu.edu.cn/" target="_blank" rel="noopener noreferrer">
                Shanghai Jiao Tong University
              </a>{' '}
              and I was privileged to delve into the application of Reinforcement
              Learning in Quadruped Robot&apos;s locomotion while collaborating with
              the{' '}
              <a href="https://apex.sjtu.edu.cn/" target="_blank" rel="noopener noreferrer">
                SJTU APEX lab
              </a>{' '}
              under the guidance of Prof.{' '}
              <a href="http://wnzhang.net/" target="_blank" rel="noopener noreferrer">
                Weinan Zhang
              </a>
              .
            </p>
            <p>
              During my senior year, I was fortunate to work with Prof.{' '}
              <a href="https://xiaolonw.github.io/" target="_blank" rel="noopener noreferrer">
                Xiaolong Wang
              </a>{' '}
              at UCSD Wang Lab as a research intern. During my time there, I also
              had the opportunity to collaborate closely with Prof.{' '}
              <a href="https://davheld.github.io/" target="_blank" rel="noopener noreferrer">
                David Held
              </a>
              .
            </p>
            <p>
              My research interests lie in{' '}
              <strong>Reinforcement Learning</strong>,{' '}
              <strong>Robot Learning</strong>,{' '}
              <strong>Computer Vision</strong> and{' '}
              <strong>Control Theory</strong>.
            </p>
            <p className="contact-note">
              If you are interested in my work, feel free to contact me for
              further discussions or potential collaborations.
            </p>
          </section>

          <section className="news" aria-labelledby="news-title">
            <div className="section-heading"><h2 id="news-title">News</h2><span lang="zh">近况</span></div>
            <ol className="news-list" tabIndex={0} aria-label="Research news, newest first">
              {news.map(({ date, html }) => (
                <li key={html}>
                  <span className="news-date">{date}</span>
                  <p dangerouslySetInnerHTML={{ __html: html }} />
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="page-section" aria-labelledby="publications-title">
          <PublicationTabs />
        </section>

        <section className="page-section education" aria-labelledby="education-title">
          <div className="section-heading"><h2 id="education-title">Education</h2><span lang="zh">求学</span></div>
          <dl>
            <dt>2024 –</dt><dd>Ph.D. in Computer Science<br /><a href="https://illinois.edu/" target="_blank" rel="noopener noreferrer">University of Illinois Urbana-Champaign</a></dd>
            <dt>2020 – 2024</dt><dd>B.S. in Computer Science (ACM Honors Class)<br /><a href="https://en.sjtu.edu.cn/" target="_blank" rel="noopener noreferrer">Shanghai Jiao Tong University</a></dd>
          </dl>
          <CatVignette />
        </section>
      </div>
      <VisitorTracker />
    </Layout>
  )
}

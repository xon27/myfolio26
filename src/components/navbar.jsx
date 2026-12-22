import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { useScrollNav } from '../hooks/useScrollNav'
import { useProjectTransition } from '../context/ProjectTransitionContext'

const LINKS = [
  { hash: '#work', label: 'Work' },
  { hash: '#design', label: 'Design' },
  { hash: '#about', label: 'About' },
  { hash: '#contact', label: 'Contact' },
]

function navHref(hash, isCasePage) {
  return isCasePage ? `/${hash}` : hash
}

export default function Navbar() {
  const location = useLocation()
  const isCasePage = location.pathname.startsWith('/work')
  const { goBack, navigateToHome } = useProjectTransition()
  const scrolled = useScrollNav()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const wasOpenRef = useRef(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    const nav = document.getElementById('nav')
    if (!nav || !isCasePage) return undefined

    gsap.set(nav, { opacity: 1, y: 0 })
    return undefined
  }, [isCasePage, location.pathname])

  useEffect(() => {
    if (!menuOpen) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen, closeMenu])

  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return undefined

    const linkInners = menu.querySelectorAll('.nav-menu-link-inner')
    const footer = menu.querySelector('.nav-menu-footer')

    if (menuOpen) {
      wasOpenRef.current = true
      gsap.set(menu, { visibility: 'visible', pointerEvents: 'auto', opacity: 1 })
      gsap.set(linkInners, { y: '110%' })

      const tl = gsap.timeline()
      tl.to(
        linkInners,
        { y: '0%', duration: 0.65, stagger: 0.08, ease: 'power4.out' }
      )
      tl.fromTo(
        footer,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
        '-=0.3'
      )

      return () => tl.kill()
    }

    if (!wasOpenRef.current) return undefined

    wasOpenRef.current = false

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(menu, { visibility: 'hidden', pointerEvents: 'none' })
      },
    })

    tl.to(footer, { opacity: 0, y: 12, duration: 0.2, ease: 'power2.in' })
    tl.to(linkInners, { y: '110%', duration: 0.3, stagger: 0.04, ease: 'power3.in' }, '-=0.1')

    return () => tl.kill()
  }, [menuOpen])

  const handleHomeClick = (e) => {
    closeMenu()
    if (!isCasePage) return
    e.preventDefault()
    goBack()
  }

  const handleCaseNavClick = (e, { hash, title }) => {
    closeMenu()
    if (!isCasePage) return
    e.preventDefault()
    navigateToHome({ title, hash })
  }

  const menu = (
    <div
      id="nav-menu"
      ref={menuRef}
      className={`nav-menu${menuOpen ? ' is-open' : ''}`}
      aria-hidden={!menuOpen}
    >
      <div
        className="nav-menu-backdrop"
        aria-hidden="true"
        onClick={closeMenu}
      />
      <div className="nav-menu-panel">
        <ul className="nav-links nav-links--menu">
          {LINKS.map(({ hash, label }, index) => (
            <li key={hash}>
              <a
                href={navHref(hash, isCasePage)}
                className="nav-menu-link"
                onClick={(e) => handleCaseNavClick(e, { hash, title: label })}
              >
                <span className="nav-menu-line">
                  <span className="nav-menu-link-inner">
                    <span className="nav-menu-num">0{index + 1}</span>
                    <span className="nav-menu-label">{label}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-menu-footer">
          <a
            href={navHref('#contact', isCasePage)}
            className="nav-menu-cta"
            onClick={(e) => handleCaseNavClick(e, { hash: '#contact', title: 'Contact' })}
          >
            <span className="nav-menu-cta-text">Let&apos;s talk</span>
            <span className="nav-menu-cta-arrow" aria-hidden="true">→</span>
          </a>
          <a href="mailto:dixoncarnacete13@gmail.com" className="nav-menu-email" onClick={closeMenu}>
            dixoncarnacete13@gmail.com
          </a>
        </div>
      </div>
    </div>
  )

  const navClassName = [
    isCasePage || scrolled ? 'scrolled' : '',
    isCasePage ? 'nav--case' : '',
    menuOpen ? 'nav-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
    <nav id="nav" className={navClassName}>
      {isCasePage ? (
        <Link to="/" className="nav-name" onClick={handleHomeClick}>
          Dixon<span className="nav-name-dot">.</span>
        </Link>
      ) : (
        <a href="#" className="nav-name" onClick={closeMenu}>
          Dixon<span className="nav-name-dot">.</span>
        </a>
      )}

      <ul className="nav-links nav-links--inline">
        {LINKS.map(({ hash, label }) => (
          <li key={hash}>
            <a
              href={navHref(hash, isCasePage)}
              onClick={(e) => handleCaseNavClick(e, { hash, title: label })}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href={navHref('#contact', isCasePage)}
        className="nav-cta nav-cta--desktop"
        onClick={(e) => handleCaseNavClick(e, { hash: '#contact', title: 'Contact' })}
      >
        Let&apos;s talk
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg
          className={`nav-ham hamRotate ham1${menuOpen ? ' active' : ''}`}
          viewBox="0 0 100 100"
          width="44"
          height="44"
          aria-hidden="true"
        >
          <path
            className="line top"
            d="m 30,33 h 40 c 0,0 9.044436,-0.654587 9.044436,-8.508902 0,-7.854315 -8.024349,-11.958003 -14.89975,-10.85914 -6.875401,1.098863 -13.637059,4.171617 -13.637059,16.368042 v 40"
          />
          <path className="line middle" d="m 30,50 h 40" />
          <path
            className="line bottom"
            d="m 30,67 h 40 c 12.796276,0 15.357889,-11.717785 15.357889,-26.851538 0,-15.133752 -4.786586,-27.274118 -16.667516,-27.274118 -11.88093,0 -18.499247,6.994427 -18.435284,17.125656 l 0.252538,40"
          />
        </svg>
      </button>
    </nav>
    {createPortal(menu, document.body)}
    </>
  )
}

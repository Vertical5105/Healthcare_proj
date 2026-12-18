import { useEffect, useRef, useState } from 'react'
import './MainSideBar.css'

const treatmentItems = [
  { label: 'Близорукость и дальнозоркость', href: '#cards-section-title' },
  { label: 'Астигматизм', href: '#cards-section-title' },
  { label: 'Катаракта и глаукома', href: '#cards-section-title' },
  { label: 'Заболевания сетчатки', href: '#cards-section-title' },
  { label: 'Детская офтальмология', href: '#cards-section-title' },
]

export const MainSideBar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="main-sidebar">
      <nav className="main-nav" aria-label="Основная навигация">
        <ul className="main-nav__list">
          <li className="main-nav__item" ref={dropdownRef}>
            <button
              type="button"
              className="main-nav__link"
              aria-expanded={isDropdownOpen}
              aria-haspopup="true"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
            >
              <span>Что мы лечим</span>
              <svg
                className="main-nav__chevron"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 4.5L6 8L9.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isDropdownOpen && (
              <ul className="main-nav__dropdown">
                {treatmentItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className="main-nav__item">
            <a href="#appointment" className="main-nav__link">
              Запись
            </a>
          </li>
          <li className="main-nav__item">
            <a href="#doctors" className="main-nav__link">
              Врачи
            </a>
          </li>
          <li className="main-nav__item">
            <a href="#about" className="main-nav__link">
              О клинике
            </a>
          </li>
          <li className="main-nav__item">
            <a href="#contacts" className="main-nav__link">
              Контакты
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './MainSideBar.css'

const treatmentItems = [
  { label: 'Каталог всех услуг', to: '/services' },
  { label: 'Офтальмология', to: '/services' },
  { label: 'Терапия и кардиология', to: '/services' },
  { label: 'Неврология и УЗИ', to: '/services' },
  { label: 'Детская педиатрия', to: '/services' },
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
                    <Link
                      to={item.to}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className="main-nav__item">
            <NavLink to="/appointment" className="main-nav__link">
              Запись
            </NavLink>
          </li>
          <li className="main-nav__item">
            <NavLink to="/doctors" className="main-nav__link">
              Врачи
            </NavLink>
          </li>
          <li className="main-nav__item">
            <NavLink to="/about" className="main-nav__link">
              О клинике
            </NavLink>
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

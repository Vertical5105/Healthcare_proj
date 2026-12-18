import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppointmentForm } from '../appointment/AppointmentForm'
import '../appointment/AppointmentSection.css'
import './Header.css'

const searchableItems = [
  { label: 'Запись на прием врача', to: '/appointment' },
  { label: 'Выбор услуг клиники', to: '/services' },
  { label: 'Диагностика зрения', to: '/services' },
  { label: 'Приём офтальмолога', to: '/services' },
  { label: 'Наши врачи', to: '/doctors' },
  { label: 'О клинике', to: '/about' },
]

export const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeModal, setActiveModal] = useState(null) // 'appointment' | 'callback' | 'account' | null
  const [submitted, setSubmitted] = useState(false)
  const [forgotPassword, setForgotPassword] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveModal(null)
        setIsSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openModal = (type) => {
    setSubmitted(false)
    setForgotPassword(false)
    setActiveModal(type)
  }

  const filteredItems = searchableItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  )

  return (
    <header className="site-header">
      <div className="upper-header">
        <div className="header-container upper-header__inner">
          <div className="upper-header__actions">
            <button
              type="button"
              className="upper-header__btn upper-header__btn--search"
              aria-label="Поиск по сайту"
              aria-expanded={isSearchOpen}
              onClick={() => setIsSearchOpen((prev) => !prev)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.9" />
                <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              className="upper-header__btn upper-header__btn--account"
              aria-label="Личный кабинет"
              onClick={() => openModal('account')}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4.5 20.5C4.5 16.9 7.8 14.5 12 14.5C16.2 14.5 19.5 16.9 19.5 20.5H4.5Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="lower-header">
        <div className="header-container lower-header__inner">
          <Link to="/" className="header-logo">
            HEALTHCARE
          </Link>

          <div className="lower-header__right">
            <span className="header-hours">Ежедневно &nbsp;09:00 – 21:00</span>

            <div className="header-phone-block">
              <a href="tel:+79958499500" className="header-phone">
                7 995 849 9500
              </a>
              <button
                type="button"
                className="header-callback"
                onClick={() => openModal('callback')}
              >
                Обратный звонок
              </button>
            </div>

            <div className="header-socials">
              <a
                href="https://wa.me/79958499500"
                target="_blank"
                rel="noreferrer"
                className="header-social-btn"
                aria-label="Написать в WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3.5C7.3 3.5 3.5 7.2 3.5 11.8C3.5 13.4 4 14.9 4.8 16.2L3.8 20.2L7.9 19.2C9.1 19.9 10.5 20.2 12 20.2C16.7 20.2 20.5 16.5 20.5 11.8C20.5 7.2 16.7 3.5 12 3.5Z"
                    stroke="#25D366"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.4 8.9C9.2 8.5 9 8.5 8.8 8.5H8.3C8.1 8.5 7.8 8.6 7.6 8.9C7.3 9.2 6.8 9.7 6.8 10.8C6.8 11.9 7.6 13 7.7 13.1C7.8 13.3 9.3 15.6 11.6 16.5C13.5 17.2 13.9 17.1 14.3 17C14.7 16.9 15.6 16.4 15.8 15.9C16 15.4 16 15 15.9 14.9C15.8 14.8 15.6 14.7 15.3 14.6C15 14.4 13.9 13.9 13.7 13.8C13.5 13.7 13.3 13.7 13.2 13.9C13 14.2 12.6 14.7 12.4 14.8C12.3 15 12.1 15 11.8 14.9C11.5 14.7 10.7 14.5 9.8 13.6C9.1 13 8.6 12.2 8.5 11.9C8.3 11.7 8.5 11.5 8.6 11.4C8.7 11.3 8.9 11.1 9 10.9C9.1 10.8 9.2 10.6 9.3 10.5C9.4 10.3 9.3 10.2 9.3 10C9.2 9.9 8.8 8.9 9.4 8.9Z"
                    fill="#25D366"
                  />
                </svg>
              </a>

              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="header-social-btn"
                aria-label="Написать в Telegram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20.5 4.8L3.8 11.3C2.7 11.7 2.7 12.4 3.6 12.7L7.9 14L17.9 7.7C18.4 7.4 18.8 7.6 18.4 7.9L10.3 15.2L10 19.6C10.5 19.6 10.7 19.4 11 19.1L13.1 17.1L17.4 20.3C18.2 20.7 18.8 20.5 19 19.5L21.9 5.9C22.2 4.8 21.5 4.4 20.5 4.8Z"
                    stroke="#2AABEE"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            <button
              type="button"
              className="header-cta"
              onClick={() => openModal('appointment')}
            >
              Записаться онлайн
            </button>
          </div>
        </div>
      </div>

      {isSearchOpen && (
        <div className="header-search-bar" role="search">
          <div className="header-container">
            <form
              className="header-search-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="search"
                className="header-search-input"
                placeholder="Поиск услуг, врачей, диагностики..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="header-search-close"
                onClick={() => setIsSearchOpen(false)}
              >
                Закрыть
              </button>
            </form>
            <div className="header-search-results">
              {filteredItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="header-search-tag"
                  onClick={() => setIsSearchOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeModal && (
        <div
          className="header-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveModal(null)
          }}
        >
          <div
            className={`header-modal ${
              activeModal === 'account' ? 'header-modal--login' : ''
            } ${
              activeModal === 'appointment' ? 'header-modal--appointment' : ''
            }`}
          >
            <button
              type="button"
              className="header-modal__close"
              aria-label="Закрыть окно"
              onClick={() => setActiveModal(null)}
            >
              ×
            </button>

            {activeModal === 'appointment' && <AppointmentForm />}

            {activeModal === 'callback' && (
              <>
                <h3 className="header-modal__title">Обратный звонок</h3>
                <p className="header-modal__subtitle">
                  Оставьте номер телефона, и мы перезвоним вам в течение 10 минут
                  (ежедневно с 09:00 до 21:00).
                </p>
                {submitted ? (
                  <div className="header-modal__success">
                    Запрос на звонок принят! Ожидайте звонка администратора.
                  </div>
                ) : (
                  <form
                    className="header-modal__form"
                    onSubmit={(event) => {
                      event.preventDefault()
                      setSubmitted(true)
                    }}
                  >
                    <label className="header-modal__field">
                      <span>Ваше имя</span>
                      <input type="text" placeholder="Имя" required />
                    </label>
                    <label className="header-modal__field">
                      <span>Телефон</span>
                      <input type="tel" placeholder="+7 (___) ___-__-__" required />
                    </label>
                    <button type="submit" className="header-modal__submit">
                      Жду звонка
                    </button>
                  </form>
                )}
              </>
            )}

            {activeModal === 'account' && (
              <>
                <h3 className="login-title">Войдите в аккаунт</h3>

                {submitted ? (
                  <div className="header-modal__success">
                    Вход выполнен успешно! Перенаправляем в личный кабинет...
                  </div>
                ) : forgotPassword ? (
                  <div className="login-recovery">
                    <p className="header-modal__subtitle">
                      Для восстановления пароля введите номер телефона, и мы
                      отправим SMS с кодом сброса.
                    </p>
                    <form
                      className="login-form"
                      onSubmit={(event) => {
                        event.preventDefault()
                        setSubmitted(true)
                      }}
                    >
                      <input
                        type="tel"
                        className="login-input"
                        placeholder="Телефон"
                        aria-label="Телефон"
                        required
                      />
                      <div className="login-actions">
                        <button type="submit" className="login-submit">
                          Отправить код
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <form
                    className="login-form"
                    onSubmit={(event) => {
                      event.preventDefault()
                      setActiveModal(null)
                      navigate('/cabinet')
                    }}
                  >
                    <input
                      type="tel"
                      className="login-input"
                      placeholder="Телефон"
                      aria-label="Телефон"
                    />

                    <div className="login-password-wrap">
                      <input
                        type="password"
                        className="login-input login-input--password"
                        placeholder="Пароль"
                        aria-label="Пароль"
                      />
                      <button
                        type="button"
                        className="login-forgot"
                        onClick={() => setForgotPassword(true)}
                      >
                        Забыли пароль?
                      </button>
                    </div>

                    <div className="login-actions">
                      <button type="submit" className="login-submit">
                        Войти
                      </button>
                      <button
                        type="button"
                        className="login-gosuslugi"
                        aria-label="Войти через Госуслуги"
                        onClick={() => {
                          setActiveModal(null)
                          navigate('/cabinet')
                        }}
                      >
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 36 36"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M18 5L29 11.2V24.8L18 31L7 24.8V11.2L18 5Z"
                            stroke="#0D4CD3"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M29 18V24.8L18 31L7 24.8V18"
                            stroke="#EE3F58"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <text
                            x="18"
                            y="16.5"
                            textAnchor="middle"
                            fill="#0D4CD3"
                            fontSize="6.4"
                            fontWeight="700"
                            fontFamily="Montserrat, Arial, sans-serif"
                          >
                            гос
                          </text>
                          <text
                            x="18"
                            y="22.8"
                            textAnchor="middle"
                            fill="#EE3F58"
                            fontSize="5.4"
                            fontWeight="700"
                            fontFamily="Montserrat, Arial, sans-serif"
                          >
                            услуги
                          </text>
                        </svg>
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

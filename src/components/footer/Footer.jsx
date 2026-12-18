import { Link } from 'react-router-dom'
import './Footer.css'

export const Footer = () => {
  return (
    <footer id="contacts" className="site-footer">
      <div className="footer-main">
        <div className="footer-container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              HEALTHCARE
            </Link>
          </div>

          <nav className="footer-nav" aria-label="Навигация в подвале">
            <Link to="/">Главная</Link>
            <Link to="/about">О клинике</Link>
            <Link to="/doctors">Специалисты</Link>
          </nav>

          <div className="footer-address">
            <span>Омск</span>
            <span>Пр. Мира 11</span>
          </div>

          <div className="footer-contacts">
            <span className="footer-hours">Ежедневно &nbsp;09:00 – 21:00</span>
            <a href="tel:+79958499500" className="footer-phone">
              7 995 849 9500
            </a>
            <a href="mailto:Healthcare@gmail.com" className="footer-email">
              Healthcare@gmail.com
            </a>

            <div className="footer-socials">
              <a
                href="https://vk.com/"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="ВКонтакте"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12.9 17.5C7.1 17.5 3.8 13.5 3.6 7H6.6C6.7 11.8 8.8 13.8 10.5 14.2V7H13.3V11.1C15 10.9 16.8 9.1 17.4 7H20.2C19.7 9.6 17.8 11.4 16.4 12.2C17.8 12.9 19.9 14.5 20.6 17.5H17.5C16.9 15.5 15.3 14 13.3 13.8V17.5H12.9Z"
                    fill="#2787F5"
                  />
                </svg>
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M13.5 20.5V12.8H16.1L16.5 9.8H13.5V7.9C13.5 7 13.8 6.4 15 6.4H16.6V3.7C16.3 3.7 15.4 3.6 14.3 3.6C12 3.6 10.4 5 10.4 7.6V9.8H7.8V12.8H10.4V20.5H13.5Z"
                    fill="#3B5998"
                  />
                </svg>
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="4.5"
                    y="4.5"
                    width="15"
                    height="15"
                    rx="4"
                    stroke="#E1306C"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="12" r="3.4" stroke="#E1306C" strokeWidth="1.8" />
                  <circle cx="16.3" cy="7.7" r="1" fill="#E1306C" />
                </svg>
              </a>

              <a
                href="https://wa.me/79958499500"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 4C7.6 4 4 7.5 4 11.8C4 13.3 4.4 14.7 5.2 15.9L4.3 19.6L8.1 18.7C9.3 19.3 10.6 19.6 12 19.6C16.4 19.6 20 16.1 20 11.8C20 7.5 16.4 4 12 4Z"
                    stroke="#25D366"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.6 9.1C9.4 8.7 9.2 8.7 9 8.7H8.5C8.3 8.7 8 8.8 7.8 9.1C7.6 9.4 7.1 9.8 7.1 10.9C7.1 11.9 7.8 12.9 7.9 13.1C8 13.2 9.4 15.4 11.6 16.2C13.4 16.9 13.8 16.8 14.2 16.7C14.6 16.6 15.4 16.2 15.6 15.7C15.8 15.2 15.8 14.8 15.7 14.7C15.6 14.6 15.4 14.5 15.1 14.4C14.8 14.2 13.8 13.7 13.6 13.6C13.4 13.5 13.2 13.5 13.1 13.8C12.9 14 12.5 14.5 12.4 14.6C12.3 14.8 12.1 14.8 11.8 14.7C11.5 14.5 10.8 14.3 9.9 13.5C9.2 12.9 8.8 12.1 8.7 11.9C8.5 11.7 8.7 11.5 8.8 11.4C8.9 11.3 9.1 11.1 9.2 10.9C9.3 10.8 9.4 10.6 9.5 10.5C9.6 10.3 9.5 10.2 9.5 10C9.4 9.9 9 9.1 9.6 9.1Z"
                    fill="#25D366"
                  />
                </svg>
              </a>

              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="Telegram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M20.2 5.2L4.2 11.4C3.1 11.8 3.1 12.5 4 12.8L8.1 14.1L17.7 8.1C18.2 7.8 18.6 8 18.2 8.3L10.4 15.3L10.1 19.5C10.6 19.5 10.8 19.3 11.1 19L13.1 17.1L17.2 20.1C18 20.5 18.5 20.3 18.7 19.4L21.5 6.3C21.8 5.2 21.1 4.8 20.2 5.2Z"
                    stroke="#2AABEE"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container">
          <span className="footer-copy">2025 «Хелскейр»</span>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import './CardsGrid.css'

function PhoropterIcon() {
  return (
    <svg
      className="card__icon card__icon--phoropter"
      viewBox="0 0 72 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 10H60M12 10V15M60 10V15M36 6V24"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="26"
        y="6"
        width="20"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M17 20H55C57.2 20 59 21.8 59 24V33C59 35.2 57.2 37 55 37H51.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M17 20C14.8 20 13 21.8 13 24V33C13 35.2 14.8 37 17 37H20.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="41" r="13" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="24" cy="41" r="7.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="41" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="48" cy="41" r="13" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="48" cy="41" r="7.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="48" cy="41" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M37 40H35M36 24V31"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GlassesIcon() {
  return (
    <svg
      className="card__icon card__icon--glasses"
      viewBox="0 0 92 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 13C4 10.5 6 9 9 9H34C37.5 9 39.5 11.2 40 14.5C40.5 17.5 39.5 23 36.5 26.5C33.5 30 29 31.5 23.5 31.5C16.5 31.5 11 28.5 8 23.5C5.5 19.5 4 15.5 4 13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M88 13C88 10.5 86 9 83 9H58C54.5 9 52.5 11.2 52 14.5C51.5 17.5 52.5 23 55.5 26.5C58.5 30 63 31.5 68.5 31.5C75.5 31.5 81 28.5 84 23.5C86.5 19.5 88 15.5 88 13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M39.5 13.5C42 11.2 50 11.2 52.5 13.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10 13.5H33C35 13.5 36 15 35.8 17.5C35.4 21.5 32.5 27 23.5 27C15 27 10.5 22 9.2 17.5C8.6 15.2 9 13.5 10 13.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M82 13.5H59C57 13.5 56 15 56.2 17.5C56.6 21.5 59.5 27 68.5 27C77 27 81.5 22 82.8 17.5C83.4 15.2 83 13.5 82 13.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 11L1 9.5M88 11L91 9.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export const CardsGrid = () => {
  return (
    <section className="cards-section" aria-labelledby="cards-section-title">
      <h2 id="cards-section-title" className="grid-title">
        <span>Медицинский центр</span> <strong>HEALTHCARE</strong>
      </h2>

      <div className="cards">
        <Link to="/appointment" className="card card--appointment">
          <div className="card__content">
            <h3 className="card__title">
              Запись на прием врача
              <br />
              в клинике
            </h3>
            <p className="card__text">
              Наши врачи – это специалисты высшей категории и кандидаты
              медицинских наук. Они диагностируют и остановят процесс болезни.
            </p>
          </div>
          <img
            className="card__image card__image--doctor"
            src="/assets/pics/doctor-card.jpg"
            alt=""
            aria-hidden="true"
          />
        </Link>

        <Link to="/services" className="card card--services">
          <div className="card__content">
            <h3 className="card__title">Выбор услуг клиники</h3>
            <p className="card__text">
              Диагностика, биометрия, лечение и т.д. Консультация и быстрая
              запись на прием в удобное для вас время.
            </p>
          </div>
          <img
            className="card__image card__image--equipment"
            src="/assets/pics/equipment-card.jpg"
            alt=""
            aria-hidden="true"
          />
        </Link>

        <Link to="/services" className="card card--diagnostics">
          <div className="card__content card__content--compact">
            <h3 className="card__title">Диагностика</h3>
            <p className="card__text">
              Диагностика зрения у детей
              <br />
              и взрослых: бесконтактно
              <br />
              и безболезненно, по Европейскому протоколу
            </p>
          </div>
          <PhoropterIcon />
        </Link>

        <Link to="/services" className="card card--results">
          <div className="card__content card__content--compact">
            <h3 className="card__title">Результаты анализов</h3>
            <p className="card__text">
              Просматривайте результаты исследований, заключения врачей и
              медицинские документы в личном кабинете.
            </p>
          </div>
          <GlassesIcon />
        </Link>
      </div>
    </section>
  )
}

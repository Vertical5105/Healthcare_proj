import { Link, useParams } from 'react-router-dom'
import { servicesData } from './servicesData'
import './ServiceDetailPage.css'

export const ServiceDetailPage = () => {
  const { serviceId } = useParams()
  const service =
    servicesData.find((item) => item.id === serviceId) || servicesData[0]

  return (
    <main className="service-detail-page">
      <div className="service-detail-container">
        <h1 className="service-detail-title">{service.title}</h1>

        <div className="service-detail-grid">
          <div className="service-detail-left">
            <article className="service-info-card">
              <div className="service-info-card__tags">
                <span>{service.category}</span>
                <span className="service-info-card__divider" aria-hidden="true" />
                <span>{service.visitType}</span>
              </div>

              <section className="service-info-card__block">
                <h2>Как проходит приём</h2>
                <p>{service.howItGoes}</p>
              </section>

              <section className="service-info-card__block">
                <h2>Что взять с собой</h2>
                <p>{service.whatToBring}</p>
              </section>
            </article>

            <Link to="/services" className="service-detail-back">
              <span aria-hidden="true">←</span>
              <span>Все услуги</span>
            </Link>
          </div>

          <aside className="service-summary-card" aria-label="Информация о приёме">
            <h2 className="service-summary-card__title">О приёме</h2>

            <div className="service-summary-list">
              <div className="service-summary-item">
                <span className="service-summary-item__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.7" />
                    <path
                      d="M5.5 19.5C5.5 16.2 8.4 14 12 14C15.6 14 18.5 16.2 18.5 19.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <div>
                  <span className="service-summary-item__label">Врач</span>
                  <strong className="service-summary-item__value">
                    {service.doctor}
                  </strong>
                </div>
              </div>

              <div className="service-summary-item">
                <span className="service-summary-item__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
                    <path
                      d="M12 7.8V12L14.8 13.8"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <div>
                  <span className="service-summary-item__label">Длительность</span>
                  <strong className="service-summary-item__value">
                    {service.durationFull}
                  </strong>
                </div>
              </div>

              <div className="service-summary-item">
                <span className="service-summary-item__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 6H13.5C15.7 6 17.2 7.3 17.2 9.2C17.2 11.1 15.7 12.4 13.5 12.4H7.5M9 6V18M7.5 15H13.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <span className="service-summary-item__label">Стоимость</span>
                  <strong className="service-summary-item__value">
                    {service.price}
                  </strong>
                </div>
              </div>
            </div>

            <Link to="/appointment" className="service-summary-card__cta">
              <span>Записаться на приём</span>
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  )
}

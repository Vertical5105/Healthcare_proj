import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { servicesData } from './servicesData'
import './ServicesPage.css'

const categories = [
  'Все направления',
  'Офтальмология',
  'Терапия',
  'Кардиология',
  'Неврология',
  'УЗИ',
  'Педиатрия',
]

export const ServicesPage = () => {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(
    () => location.state?.category || 'Все направления',
  )

  useEffect(() => {
    if (location.state?.category) {
      setSelectedCategory(location.state.category)
    }
  }, [location.key, location.state])

  const filteredServices = servicesData.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Все направления' ||
      item.category === selectedCategory
    const matchesQuery =
      item.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      item.category.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  })

  return (
    <main className="services-page">
      <div className="services-container">
        <h1 className="services-title">Каталог услуг</h1>

        <div className="services-toolbar">
          <div className="services-search">
            <svg
              className="services-search__icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M16.5 16.5L21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              className="services-search__input"
              placeholder="Поиск по названию услуги"
              aria-label="Поиск по названию услуги"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="services-filter">
            <select
              className="services-filter__select"
              aria-label="Фильтр по направлению"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <svg
              className="services-filter__chevron"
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
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="services-empty">
            По вашему запросу услуги не найдены. Попробуйте изменить фильтр.
          </div>
        ) : (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__category">
                    {service.category}
                  </span>
                  <span className="service-card__badge">{service.icon}</span>
                </div>

                <h2 className="service-card__title">{service.title}</h2>

                <div className="service-card__bottom">
                  <div className="service-card__meta">
                    <div>
                      <span className="service-card__meta-label">
                        Длительность
                      </span>
                      <strong className="service-card__meta-value">
                        {service.duration}
                      </strong>
                    </div>
                    <div>
                      <span className="service-card__meta-label">Стоимость</span>
                      <strong className="service-card__meta-value">
                        {service.price}
                      </strong>
                    </div>
                  </div>

                  <Link
                    to={`/services/${service.id}`}
                    className="service-card__btn"
                  >
                    <span>Подробнее</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

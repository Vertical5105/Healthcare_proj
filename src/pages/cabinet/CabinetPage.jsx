import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CabinetPage.css'

const appointmentsList = [
  {
    id: 'immunology',
    type: 'Анализ',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M14 7H22M15.5 7V13.5L9.8 24.8C9.2 26 10.1 27.5 11.5 27.5H24.5C25.9 27.5 26.8 26 26.2 24.8L20.5 13.5V7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.2 21H23.8M15 3.5C15 4.5 14.3 5 14.3 5.8M18 3C18 4.2 17.3 4.8 17.3 5.8M21 3.5C21 4.5 20.3 5 20.3 5.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: 'Иммунология',
    referrer: 'ОмГТУ г. Омск',
    doctor: 'Сексова А.Е.',
    date: '24.05.2025  8:05',
    status: 'Результаты готовы',
    summary:
      'Показатели иммунного статуса в пределах возрастной нормы. Острых воспалительных процессов не выявлено. Рекомендовано плановое наблюдение через 6 месяцев.',
  },
  {
    id: 'surgery',
    type: 'Лечение',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 29.5C18 29.5 6.5 22.3 6.5 13.8C6.5 10.1 9.4 7.2 13 7.2C15.2 7.2 17.1 8.4 18 10.2C18.9 8.4 20.8 7.2 23 7.2C26.6 7.2 29.5 10.1 29.5 13.8C29.5 22.3 18 29.5 18 29.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Хирургическая операция',
    referrer: 'ОмГТУ г. Омск',
    doctor: 'Сексова А.Е.',
    date: '24.05.2025  8:05',
    status: 'Выполнено',
    summary:
      'Операция прошла штатно без осложнений. Послеоперационный период стабильный, назначен контрольный осмотр у лечащего врача.',
  },
]

const notificationsList = [
  {
    id: 'n1',
    title: 'Результаты анализа «Иммунология» готовы',
    text: 'Вы можете ознакомиться с заключением врача в разделе «Ваши записи».',
    time: '24.05.2025, 14:20',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Запись на приём подтверждена',
    text: 'Напоминаем о плановом приёме у Новиковой Л.Д. в клинике HEALTHCARE.',
    time: '22.05.2025, 10:05',
    unread: false,
  },
]

export const CabinetPage = () => {
  const [activeTab, setActiveTab] = useState('profile') // 'profile' | 'records' | 'notifications'
  const [selectedRecord, setSelectedRecord] = useState(null)

  return (
    <div className="cabinet-page">
      <header className="cabinet-header">
        <div className="cabinet-header__top" />
        <div className="cabinet-header__main">
          <div className="cabinet-container cabinet-header__inner">
            <div className="cabinet-brand">
              <Link to="/" className="cabinet-logo">
                HEALTHCARE
              </Link>
              <span className="cabinet-brand__divider" aria-hidden="true" />
              <span className="cabinet-brand__subtitle">Личный кабинет</span>
            </div>

            <div className="cabinet-header__right">
              <div className="cabinet-phone-block">
                <a href="tel:+79958499500" className="cabinet-phone">
                  7 995 849 9500
                </a>
                <Link to="/appointment" className="cabinet-callback">
                  Обратный звонок
                </Link>
              </div>

              <div className="cabinet-socials">
                <a
                  href="https://wa.me/79958499500"
                  target="_blank"
                  rel="noreferrer"
                  className="cabinet-social-btn"
                  aria-label="WhatsApp"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 3.5C7.3 3.5 3.5 7.2 3.5 11.8C3.5 13.4 4 14.9 4.8 16.2L3.8 20.2L7.9 19.2C9.1 19.9 10.5 20.2 12 20.2C16.7 20.2 20.5 16.5 20.5 11.8C20.5 7.2 16.7 3.5 12 3.5Z"
                      stroke="#25D366"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href="https://t.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="cabinet-social-btn"
                  aria-label="Telegram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M20.5 4.8L3.8 11.3C2.7 11.7 2.7 12.4 3.6 12.7L7.9 14L17.9 7.7C18.4 7.4 18.8 7.6 18.4 7.9L10.3 15.2L10 19.6C10.5 19.6 10.7 19.4 11 19.1L13.1 17.1L17.4 20.3C18.2 20.7 18.8 20.5 19 19.5L21.9 5.9C22.2 4.8 21.5 4.4 20.5 4.8Z"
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
      </header>

      <nav className="cabinet-tabs" aria-label="Разделы личного кабинета">
        <button
          type="button"
          className={`cabinet-tab ${activeTab === 'profile' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Личные данные
        </button>
        <button
          type="button"
          className={`cabinet-tab ${activeTab === 'records' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('records')}
        >
          Ваши записи
        </button>
        <button
          type="button"
          className={`cabinet-tab ${activeTab === 'notifications' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Уведомления
        </button>
      </nav>

      <main className="cabinet-content">
        {activeTab === 'profile' && (
          <div className="cabinet-profile-card">
            <div className="cabinet-profile-cover" />

            <div className="cabinet-profile-body">
              <div className="cabinet-profile-top">
                <div className="cabinet-profile-avatar">
                  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
                    <circle cx="40" cy="40" r="40" fill="#E2E8F0" />
                    <circle cx="40" cy="31" r="13" fill="#94A3B8" />
                    <path
                      d="M16 68C16 55.8 26.7 48 40 48C53.3 48 64 55.8 64 68"
                      fill="#94A3B8"
                    />
                  </svg>
                </div>
                <h1 className="cabinet-profile-name">Студенок Вадим Игоревич</h1>
              </div>

              <div className="cabinet-profile-grid">
                <section className="cabinet-info-col">
                  <h2>Основная информация</h2>
                  <p>
                    Дата рождения: <strong>17.07.2006</strong>
                  </p>
                  <p>
                    Пол: <strong>Мужской</strong>
                  </p>
                  <p>
                    Email: <strong>vadimstudenok3@gmail.com</strong>
                  </p>
                  <p>
                    Телефон: <strong>7 995 849 9500</strong>
                  </p>
                  <p>
                    Адрес проживания: <strong>Омск, Магистральная 38Б</strong>
                  </p>
                </section>

                <section className="cabinet-info-col">
                  <h2>Медицинские данные</h2>
                  <p>
                    Номер медицинской карты: <strong>0000-0000-000</strong>
                  </p>
                  <p>
                    Группа крови: <strong>0(I) Rh+</strong>
                  </p>
                  <p>
                    Хронические заболевания: <strong>Бронхиальная астма</strong>
                  </p>
                  <p>
                    Прикреплённый врач:{' '}
                    <Link to="/doctors" className="cabinet-doctor-link">
                      Новикова Л.Д.
                    </Link>
                  </p>
                  <p>
                    Аллергии: <strong>Отсутствуют</strong>
                  </p>
                </section>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="cabinet-records-list">
            {appointmentsList.map((item) => (
              <article key={item.id} className="cabinet-record-card">
                <div className="cabinet-record-card__type">
                  <div className="cabinet-record-card__icon">{item.icon}</div>
                  <span>{item.type}</span>
                </div>

                <div className="cabinet-record-card__main">
                  <h3>{item.title}</h3>
                  <p>Направитель: {item.referrer}</p>
                  <p>Врач: {item.doctor}</p>
                  <span className="cabinet-record-card__date">{item.date}</span>
                </div>

                <div className="cabinet-record-card__actions">
                  <span className="cabinet-record-card__status">
                    {item.status}
                  </span>
                  <button
                    type="button"
                    className="cabinet-record-btn"
                    onClick={() => setSelectedRecord(item)}
                  >
                    <span className="cabinet-record-btn__label">Посмотреть</span>
                    <span className="cabinet-record-btn__dl" aria-hidden="true">
                      ↓
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="cabinet-notifications-list">
            {notificationsList.map((note) => (
              <article
                key={note.id}
                className={`cabinet-note-card ${
                  note.unread ? 'is-unread' : ''
                }`}
              >
                <div className="cabinet-note-card__head">
                  <h3>{note.title}</h3>
                  <span>{note.time}</span>
                </div>
                <p>{note.text}</p>
              </article>
            ))}
          </div>
        )}
      </main>

      {selectedRecord && (
        <div
          className="cabinet-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedRecord(null)
          }}
        >
          <div className="cabinet-modal">
            <button
              type="button"
              className="cabinet-modal__close"
              aria-label="Закрыть"
              onClick={() => setSelectedRecord(null)}
            >
              ×
            </button>
            <span className="cabinet-record-card__status">
              {selectedRecord.status}
            </span>
            <h3>{selectedRecord.title}</h3>
            <p className="cabinet-modal__meta">
              Врач: {selectedRecord.doctor} · {selectedRecord.date}
            </p>
            <p className="cabinet-modal__text">{selectedRecord.summary}</p>
          </div>
        </div>
      )}
    </div>
  )
}

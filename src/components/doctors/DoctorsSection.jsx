import { useState } from 'react'
import './DoctorsSection.css'

const defaultSchedule = [
  { day: 'ПН', hours: ['09:00', '17:00'] },
  { day: 'ВТ', hours: ['12:00', '20:00'] },
  { day: 'СР', hours: ['09:00', '17:00'] },
  { day: 'ЧТ', hours: ['12:00', '20:00'] },
  { day: 'ПТ', hours: ['09:00', '15:00'] },
  { day: 'СБ', hours: ['Вых.'] },
  { day: 'ВС', hours: ['Вых.'] },
]

const doctors = [
  {
    id: 'novikova',
    name: 'Новикова Людмила Дмитриевна',
    shortRole: 'Врач-офтальмолог',
    role: 'Главный врач, офтальмолог',
    directions:
      'Проверка зрения, диагностика заболеваний глаз, подбор очков и контактных линз.',
    experience: '15 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'sokolova',
    name: 'Соколова Анна Игоревна',
    shortRole: 'Врач-терапевт',
    role: 'Врач-терапевт высшей категории',
    directions:
      'Первичная диагностика, оценка общего состояния организма и адаптации к земным условиям.',
    experience: '12 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'lambina',
    name: 'Ламбина Татьяна Александровна',
    shortRole: 'Врач-кардиолог',
    role: 'Врач-кардиолог',
    directions:
      'Комплексное обследование сосудов глазного дна и сердечно-сосудистой системы.',
    experience: '14 лет',
    duration: '40 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'orlova',
    name: 'Орлова Мария Сергеевна',
    shortRole: 'Врач-невролог',
    role: 'Врач-невролог',
    directions:
      'Диагностика зрительных нервов, нейроофтальмология и восстановление проводимости.',
    experience: '10 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'belova',
    name: 'Белова Ирина Павловна',
    shortRole: 'Врач-педиатр',
    role: 'Детский врач-офтальмолог, педиатр',
    directions:
      'Бережная бесконтактная диагностика зрения у детей по Европейскому протоколу.',
    experience: '11 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'morozova',
    name: 'Морозова Ольга Андреевна',
    shortRole: 'Врач-эндокринолог',
    role: 'Врач-эндокринолог',
    directions:
      'Контроль обменных процессов и профилактика эндокринной офтальмопатии.',
    experience: '9 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'volkova',
    name: 'Волкова Елена Викторовна',
    shortRole: 'Врач-дерматолог',
    role: 'Врач-дерматолог',
    directions:
      'Диагностика и лечение заболеваний кожи век и окологлазничной области.',
    experience: '8 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'krylova',
    name: 'Крылова Дарья Олеговна',
    shortRole: 'Врач-гастроэнтеролог',
    role: 'Врач-гастроэнтеролог',
    directions:
      'Подбор нутритивной поддержки для здоровья сетчатки и обменного баланса.',
    experience: '10 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'zaytseva',
    name: 'Зайцева Алина Романовна',
    shortRole: 'Врач-оториноларинголог',
    role: 'Врач-оториноларинголог',
    directions:
      'Совместная диагностика носослезных каналов и смежных ЛОР-патологий.',
    experience: '13 лет',
    duration: '30 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
  {
    id: 'petrova',
    name: 'Петрова Вера Николаевна',
    shortRole: 'Врач-хирург',
    role: 'Офтальмохирург',
    directions:
      'Микрохирургия глаза, лазерная коррекция и малоинвазивные операции.',
    experience: '16 лет',
    duration: '45 минут',
    location: 'В клинике',
    schedule: defaultSchedule,
  },
]

export const DoctorsSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedDoctor = doctors[selectedIndex]

  const selectPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + doctors.length) % doctors.length)
  }

  const selectNext = () => {
    setSelectedIndex((prev) => (prev + 1) % doctors.length)
  }

  return (
    <section id="doctors" className="doctors-section" aria-labelledby="doctors-title">
      <div className="doctors-container">
        <header className="doctors-header">
          <h2 id="doctors-title" className="doctors-title">
            Наши врачи
          </h2>
          <p className="doctors-subtitle">
            Врачи, прошедшие подготовку для работы с инопланетными биосистемами
          </p>
        </header>

        <div className="doctors-layout">
          <div className="doctors-list-column">
            <button
              type="button"
              className="doctors-nav-btn"
              onClick={selectPrev}
              aria-label="Предыдущий врач"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="doctors-grid" role="listbox" aria-label="Список врачей">
              {doctors.map((doctor, index) => {
                const isActive = index === selectedIndex
                return (
                  <button
                    key={doctor.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={`doctor-mini-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <img
                      src="/assets/pics/doctor-novikova.jpg"
                      alt=""
                      className="doctor-mini-card__avatar"
                      aria-hidden="true"
                    />
                    <span className="doctor-mini-card__info">
                      <span className="doctor-mini-card__name">{doctor.name}</span>
                      <span className="doctor-mini-card__role">{doctor.shortRole}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="doctors-nav-btn"
              onClick={selectNext}
              aria-label="Следующий врач"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 3.5V12.5M8 12.5L4.5 9M8 12.5L11.5 9"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="doctor-detail-wrap">
            <article className="doctor-detail-card" aria-live="polite">
              <div className="doctor-detail-card__photo-box">
                <img
                  src="/assets/pics/doctor-novikova.jpg"
                  alt={selectedDoctor.name}
                  className="doctor-detail-card__photo"
                />
              </div>

              <div className="doctor-detail-card__body">
                <h3 className="doctor-detail-card__name">{selectedDoctor.name}</h3>
                <p className="doctor-detail-card__role">{selectedDoctor.role}</p>

                <div className="doctor-detail-card__section">
                  <h4 className="doctor-detail-card__label">Направления работы</h4>
                  <p className="doctor-detail-card__desc">{selectedDoctor.directions}</p>
                </div>

                <div className="doctor-meta-bar">
                  <div className="doctor-meta-item">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="9" r="5" stroke="#0c669c" strokeWidth="1.6" />
                      <path
                        d="M9.5 13.5L8.5 20L12 18L15.5 20L14.5 13.5"
                        stroke="#0c669c"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div>
                      <span className="doctor-meta-item__title">Стаж работы</span>
                      <strong className="doctor-meta-item__value">
                        {selectedDoctor.experience}
                      </strong>
                    </div>
                  </div>

                  <div className="doctor-meta-item">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="8.5" stroke="#0c669c" strokeWidth="1.6" />
                      <path
                        d="M12 7.5V12L15 14"
                        stroke="#0c669c"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div>
                      <span className="doctor-meta-item__title">Длительность</span>
                      <strong className="doctor-meta-item__value">
                        {selectedDoctor.duration}
                      </strong>
                    </div>
                  </div>

                  <div className="doctor-meta-item">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 20.5C12 20.5 18 14.8 18 10C18 6.7 15.3 4 12 4C8.7 4 6 6.7 6 10C6 14.8 12 20.5 12 20.5Z"
                        stroke="#0c669c"
                        strokeWidth="1.6"
                      />
                      <circle cx="12" cy="10" r="2.2" stroke="#0c669c" strokeWidth="1.6" />
                    </svg>
                    <div>
                      <span className="doctor-meta-item__title">Место приёма</span>
                      <strong className="doctor-meta-item__value">
                        {selectedDoctor.location}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="doctor-detail-card__section">
                  <h4 className="doctor-detail-card__label">Часы приёма</h4>
                  <div className="doctor-schedule">
                    {selectedDoctor.schedule.map((item) => (
                      <div key={item.day} className="doctor-schedule__day">
                        <div className="doctor-schedule__head">{item.day}</div>
                        <div className="doctor-schedule__hours">
                          {item.hours.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

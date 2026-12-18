import './AboutSection.css'

const advantages = [
  {
    title: 'Современное оборудование для диагностики и аппаратного лечения',
    description:
      'Благодаря новейшему оборудованию и опыту наших врачей мы оказываем помощь детям с рождения',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="12" y="7" width="20" height="17" rx="3" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="22" cy="15.5" r="4.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M15 24V28H29V24M10 34H34M16 28L14 34M28 28L30 34"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: '3 из 4 клиентов нашей клиники приходят по рекомендации',
    description:
      'Более 13 000 счастливых клиентов рекомендуют клинику своим друзьям и знакомым, а так же нас рекомендуют врачи со всего мира',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path
          d="M22 36.5C22 36.5 7.5 27.6 7.5 16.8C7.5 12.2 11 8.5 15.4 8.5C18.2 8.5 20.6 10 22 12.3C23.4 10 25.8 8.5 28.6 8.5C33 8.5 36.5 12.2 36.5 16.8C36.5 27.6 22 36.5 22 36.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Колоссальный опыт высококлассных врачей высшей категории',
    description:
      'Занимаемся клиническими исследованиями, выступаем на научных конференциях и публикуем статьи в науч.журналах',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path
          d="M14 9H30V18C30 22.4 26.4 26 22 26C17.6 26 14 22.4 14 18V9Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M14 12H9.5C9.5 17 11.5 20 14.5 20.5M30 12H34.5C34.5 17 32.5 20 29.5 20.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M22 26V32M15 36H29M17 32H27"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M22 13.5L23.1 15.8L25.6 16.2L23.8 17.9L24.2 20.4L22 19.2L19.8 20.4L20.2 17.9L18.4 16.2L20.9 15.8L22 13.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Лечение – это наша специализация',
    description:
      'Нас рекомендуют 4 из 5 врачей. Доверьте здоровье профессионалам!',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="14" y="8" width="16" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M22 10.2V12.8M20.7 11.5H23.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M16 15V19C16 22.3 18.7 25 22 25C25.3 25 28 22.3 28 19V15"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M10.5 36C10.5 30.8 15.6 27.5 22 27.5C28.4 27.5 33.5 30.8 33.5 36H10.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export const AboutSection = () => {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-container">
        <h2 id="about-title" className="about-title">
          О клинике
        </h2>

        <div className="about-hero">
          <div className="about-photo-wrap">
            <img
              src="/assets/pics/clinic-building.jpg"
              alt="Здание медицинского центра HEALTHCARE"
              className="about-photo"
            />
          </div>

          <div className="about-copy">
            <p>
              В Healthcare мы применяем индивидуальный подход и поиск
              оптимального решения для каждого пациента с учётом его диагноза,
              возможностей и пожеланий
            </p>
            <p>
              У нас ведут приём специалисты разных профилей благодаря чему мы
              можем предложить нашим клиентам комплексное лечение
            </p>
            <p>
              Мы работаем, чтобы у вас появилась возможность жить полной жизнью
            </p>
          </div>
        </div>

        <div className="about-advantages">
          {advantages.map((item) => (
            <article key={item.title} className="about-advantage">
              <div className="about-advantage__icon">{item.icon}</div>
              <h3 className="about-advantage__title">{item.title}</h3>
              <p className="about-advantage__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

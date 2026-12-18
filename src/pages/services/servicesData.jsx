export const servicesData = [
  {
    id: 'ophthalmology',
    category: 'Офтальмология',
    visitType: 'Первичный приём',
    title: 'Приём офтальмолога',
    doctor: 'Новикова Людмила Дмитриевна',
    duration: '30 мин',
    durationFull: '30 минут',
    price: '2 500 ₽',
    howItGoes:
      'Врач уточнит, что вас беспокоит, проверит остроту зрения и осмотрит глаза. Если нужна коррекция зрения, обсудит с вами подбор очков или контактных линз.',
    whatToBring:
      'Возьмите очки, которыми пользуетесь, и результаты предыдущих обследований, если они у вас есть.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M2.5 12C4.8 7.8 8.2 5.8 12 5.8C15.8 5.8 19.2 7.8 21.5 12C19.2 16.2 15.8 18.2 12 18.2C8.2 18.2 4.8 16.2 2.5 12Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: 'therapy',
    category: 'Терапия',
    visitType: 'Первичный приём',
    title: 'Консультация терапевта',
    doctor: 'Соколова Анна Игоревна',
    duration: '30 мин',
    durationFull: '30 минут',
    price: '2 000 ₽',
    howItGoes:
      'Врач проведёт подробный опрос, измерит основные показатели здоровья, оценит общее состояние организма и при необходимости составит план дополнительных обследований.',
    whatToBring:
      'Возьмите с собой результаты недавних анализов и список препаратов, которые принимаете на постоянной основе.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.5 4.5H14.5V9.5H19.5V14.5H14.5V19.5H9.5V14.5H4.5V9.5H9.5V4.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'cardiology',
    category: 'Кардиология',
    visitType: 'Диагностика',
    title: 'ЭКГ с расшифровкой',
    doctor: 'Ламбина Татьяна Александровна',
    duration: '15 мин',
    durationFull: '15 минут',
    price: '1 200 ₽',
    howItGoes:
      'Специалист снимет электрокардиограмму в 12 отведениях в спокойном состоянии. Сразу после процедуры врач-кардиолог подготовит подробную расшифровку и заключение.',
    whatToBring:
      'Если у вас есть предыдущие ленты ЭКГ или выписки кардиолога, возьмите их с собой для оценки динамики.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 12H7L9.5 6.5L13.5 17.5L16.5 12H21"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'neurology',
    category: 'Неврология',
    visitType: 'Первичный приём',
    title: 'Приём невролога',
    doctor: 'Орлова Мария Сергеевна',
    duration: '40 мин',
    durationFull: '40 минут',
    price: '2 800 ₽',
    howItGoes:
      'Врач оценит рефлексы, координацию, чувствительность и состояние зрительных нервов, уточнит характер жалоб и подберёт безопасную схему лечения.',
    whatToBring:
      'Возьмите заключения МРТ, КТ или УЗИ сосудов, если вы проходили их ранее.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.5 5C7.2 5 5.5 6.8 5.5 9C5.5 9.8 5.7 10.5 6.1 11.1C5.4 11.8 5 12.8 5 13.8C5 16 6.8 17.8 9 17.8H11V5H9.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M14.5 5C16.8 5 18.5 6.8 18.5 9C18.5 9.8 18.3 10.5 17.9 11.1C18.6 11.8 19 12.8 19 13.8C19 16 17.2 17.8 15 17.8H13V5H14.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  {
    id: 'ultrasound',
    category: 'УЗИ',
    visitType: 'Диагностика',
    title: 'УЗИ щитовидной железы',
    doctor: 'Морозова Ольга Андреевна',
    duration: '20 мин',
    durationFull: '20 минут',
    price: '1 600 ₽',
    howItGoes:
      'Безболезненное ультразвуковое исследование проводится на высокоточном сканере. Врач оценит размеры, структуру и кровоток железы и сразу выдаст протокол.',
    whatToBring:
      'Специальная подготовка не требуется. Возьмите прошлые протоколы УЗИ и результаты анализов на гормоны, если они есть.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 19H15M12 16V19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'pediatrics',
    category: 'Педиатрия',
    visitType: 'Первичный приём',
    title: 'Консультация педиатра',
    doctor: 'Белова Ирина Павловна',
    duration: '30 мин',
    durationFull: '30 минут',
    price: '2 300 ₽',
    howItGoes:
      'Врач проведёт бережный осмотр ребёнка в спокойной обстановке, оценит физическое развитие и даст понятные рекомендации родителям.',
    whatToBring:
      'Возьмите прививочный сертификат, выписку из амбулаторной карты и результаты недавних анализов.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="9.5" cy="10.5" r="1" fill="currentColor" />
        <circle cx="14.5" cy="10.5" r="1" fill="currentColor" />
        <path
          d="M9.5 14.5C10.2 15.5 11.1 16 12 16C12.9 16 13.8 15.5 14.5 14.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

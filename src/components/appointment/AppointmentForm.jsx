import { useRef, useState } from 'react'

function formatDateInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)}.${digits.slice(2)}`
  return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`
}

function isoToDisplayDate(iso) {
  if (!iso) return ''
  const [year, month, day] = iso.split('-')
  if (!year || !month || !day) return ''
  return `${day}.${month}.${year.slice(-2)}`
}

export const AppointmentForm = () => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [date, setDate] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const datePickerRef = useRef(null)

  const openDatePicker = () => {
    const picker = datePickerRef.current
    if (!picker) return
    if (typeof picker.showPicker === 'function') {
      picker.showPicker()
    } else {
      picker.focus()
      picker.click()
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setPhone('')
    setService('')
    setDate('')
    setSubmitted(false)
  }

  return (
    <>
      <h3 className="appointment-card__title">Записаться на приём</h3>

      {submitted ? (
        <div className="appointment-success">
          <p>
            Спасибо, {name || 'пациент'}! Ваша заявка принята. Наш администратор
            свяжется с вами в ближайшее время.
          </p>
          <button
            type="button"
            className="appointment-submit"
            onClick={handleReset}
          >
            Отправить еще одну заявку
          </button>
        </div>
      ) : (
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="appointment-form__row">
            <input
              type="text"
              className="appointment-input"
              placeholder="Имя"
              aria-label="Имя"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <input
              type="tel"
              className="appointment-input"
              placeholder="Телефон"
              aria-label="Телефон"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>

          <div className="appointment-select-wrap">
            <select
              className={`appointment-input appointment-select ${
                service === '' ? 'is-placeholder' : ''
              }`}
              aria-label="Услуга"
              value={service}
              onChange={(event) => setService(event.target.value)}
              required
            >
              <option value="" disabled>
                Услуга
              </option>
              <option value="diagnostics">Диагностика зрения</option>
              <option value="consult">Прием врача-офтальмолога</option>
              <option value="biometry">Биометрия и подбор оптики</option>
              <option value="treatment">Курс лечения</option>
              <option value="results">Консультация по результатам</option>
            </select>
            <svg
              className="appointment-select-chevron"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="#0c669c"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="appointment-form__row">
            <div className="appointment-date-wrap">
              <input
                type="text"
                inputMode="numeric"
                className="appointment-input appointment-date-input"
                placeholder="02.05.25"
                aria-label="Желаемая дата приёма"
                value={date}
                onChange={(event) => setDate(formatDateInput(event.target.value))}
              />
              <input
                ref={datePickerRef}
                type="date"
                className="appointment-date-native"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(event) => setDate(isoToDisplayDate(event.target.value))}
              />
              <button
                type="button"
                className="appointment-date-btn"
                aria-label="Выбрать дату в календаре"
                onClick={openDatePicker}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="16"
                    rx="2"
                    stroke="#3bbac2"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M3 9.5H21M8 3V6M16 3V6"
                    stroke="#3bbac2"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <circle cx="8.5" cy="13.5" r="1" fill="#3bbac2" />
                  <circle cx="12" cy="13.5" r="1" fill="#3bbac2" />
                  <circle cx="15.5" cy="13.5" r="1" fill="#3bbac2" />
                  <circle cx="8.5" cy="17" r="1" fill="#3bbac2" />
                  <circle cx="12" cy="17" r="1" fill="#3bbac2" />
                </svg>
              </button>
            </div>

            <button type="submit" className="appointment-submit">
              Записаться
            </button>
          </div>

          <p className="appointment-policy">
            Отправляя форму, ты соглашаешься с{' '}
            <a href="#appointment">политикой конфиденциальности.</a>
          </p>
        </form>
      )}
    </>
  )
}

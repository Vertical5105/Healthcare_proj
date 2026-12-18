import { AppointmentForm } from './AppointmentForm'
import './AppointmentSection.css'

export const AppointmentSection = () => {
  return (
    <section
      id="appointment"
      className="appointment-section"
      aria-labelledby="appointment-title"
    >
      <div className="appointment-container">
        <div className="appointment-copy">
          <h2 id="appointment-title" className="appointment-copy__title">
            Запишитесь на прием
          </h2>
          <p className="appointment-copy__lead">
            Заполните форму для записи на прием
            <br />
            Наши администраторы свяжутся
            <br />
            с вами сразу как освободятся.
          </p>
          <p className="appointment-copy__text">
            Благодаря нашему сервису и доброжелательному отношению вы не
            потратите время зря и не простоите в очередях весь день.
            <br />
            Мы предварительно ответим на ваши вопросы, запишем на удобное для
            вас время и напомним вам о записи заранее.
          </p>
        </div>

        <div className="appointment-card">
          <AppointmentForm />
        </div>
      </div>
    </section>
  )
}

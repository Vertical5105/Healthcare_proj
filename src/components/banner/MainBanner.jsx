import './MainBanner.css'

const facts = [
  <>
    <strong>15 лет</strong>
    <span>успешной работы</span>
  </>,
  <>
    <small>Более</small>
    <strong>13 000</strong>
    <span>довольных пациентов</span>
  </>,
  <>
    <strong>Единственная</strong>
    <span>во всем мире</span>
  </>,
]

export default function MainBanner() {
  return (
    <main className="hero" aria-label="О медицинском центре HEALTHCARE">
      <div className="hero__inner">
        <section className="hero__copy">
          <h1>
            <span>Медицинский центр</span>
            HEALTHCARE
          </h1>
          <div className="hero__description">
            <p>
              Наши пациенты с разных уголков Галактики остаются довольны
              клиникой на протяжении многих световых лет — это подтверждает,
              что мы ориентированы на долгосрочное межпланетное сотрудничество.
            </p>
            <p>
              Мы учитываем особенности зрительных органов различных видов и
              используем передовые технологии, адаптированные под вашу
              биологию. Доверьте здоровье своих глаз профессионалам, которые
              понимают внеземные потребности!
            </p>
          </div>
        </section>

        <div className="hero__portrait" aria-hidden="true">
          <img src="/assets/pics/Genadiy.png" alt="" />
        </div>

        <aside className="hero__facts" aria-label="HEALTHCARE в цифрах">
          {facts.map((fact, index) => (
            <div className="fact" key={index}>
              {fact}
            </div>
          ))}
        </aside>
      </div>
    </main>
  )
}

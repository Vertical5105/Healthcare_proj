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
              Наши пациенты доверяют нам заботу о своём здоровье на протяжении многих лет.
              Мы ценим это доверие и стремимся выстраивать долгосрочные отношения с каждым пациентом.
            </p>
            <p>
              Мы учитываем индивидуальные особенности организма, применяем современные методы диагностики и лечения, создавая комфортные условия для каждого.
              Доверьте своё здоровье профессионалам, которые заботятся о вашем благополучии!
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

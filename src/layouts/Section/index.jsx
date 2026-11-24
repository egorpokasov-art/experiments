import './Section.scss'

export default (props) => {
  const {
    title,
    description,
    children,
  } = props

  return (
    <section className="section container">
      <header className="section__header">
        <div className="section__header-inner">
          <h2 className="section__title puddle-bg">{title}</h2>
          <div className="section__description">
            <p>
              {description}
            </p>
          </div>
        </div>
      </header>
      <div className="section__body">
        {children}
      </div>
    </section>
  )
}
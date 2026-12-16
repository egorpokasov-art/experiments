import './Section.scss'
import getModifiers from "@/scripts/utils/getModifiers.js";

export default (props) => {
  const {
    title,
    description,
    children,
    mods = [],
    id
  } = props

  const classes = {
    sectionDescription: 'section__description',
  }

  return (
    <section className="section container" id={id}>
      <header className="section__header">
        <div className="section__header-inner">
          <h2 className="section__title puddle-bg">{title}</h2>
          <div className={`
            ${classes.sectionDescription} 
            ${getModifiers(classes.sectionDescription, mods)}
          `}>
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
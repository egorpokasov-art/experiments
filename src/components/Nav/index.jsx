import './Nav.scss'
import project from './project.json'

export default (props) => {
  const {
    className = ''
  } = props
  const { navItems } = project

  return (
    <nav className={`menu ${className}`}>
      <ul className="menu__list">
        {navItems.map(({ label, url }, index) => (
          <li className="menu__item" key={index}>
            <a
              className="menu__link"
              href={url}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
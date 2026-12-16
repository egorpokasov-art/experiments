import './Navigation.scss'
import project from '../../../project.json'
import getModifiers from "@/scripts/utils/getModifiers.js";

export default ({ mods = [] }) => {
  const { navItems } = project

  const blockClassName = 'menu'

  return (
    <nav className={`${blockClassName} ${getModifiers(blockClassName, mods)}`}>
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
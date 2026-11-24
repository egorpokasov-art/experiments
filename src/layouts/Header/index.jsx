import './Header.scss'
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import BurgerButton from "@/components/BurgerButton";
import project from './project.json'

export default () => {
  const { navItems } = project

  return (
    <header className="header" data-js-header="">
      <div className="header__inner container">
        <Logo className="header__logo"/>
        <BurgerButton
          className="header__burger-button visible-tablet"
          label="Open navigation menu"
          aria-expanded="false"
          data-js-header-burger-button=""
        />
        <div className="header__mobile-overlay">
          <nav className="header__menu">
            <ul className="header__menu-list">
              {navItems.map(({ label, url }, index) => (
                <li className="header__menu-item" key={index}>
                  <a
                    className="header__menu-link"
                    href={url}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            className="header__request-button"
            label="Request a quote"
            mods={['transparent']}
          />
        </div>
      </div>
    </header>
  )
}

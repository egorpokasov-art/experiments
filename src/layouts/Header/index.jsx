import './Header.scss'
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import BurgerButton from "@/components/BurgerButton";

export default () => {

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
          <Nav className="header__menu"/>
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

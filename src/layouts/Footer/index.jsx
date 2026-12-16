import './Footer.scss'
import Logo from "@/components/Logo";
import Navigation from "@/components/Navigation";
import Socials from "@/components/Socials";
import Form from "@/components/Form";
import Field from "@/components/Field";

export default (props) => {
  const {

  } = props

  return (
    <footer className="footer container">
      <div className="footer__inner">
        <header className="footer__header">
          <Logo className="footer__logo" logo="logo_white"/>
          <Navigation mods={['alt']}/>
          <Socials className="footer__soc1als" mods={['focus-visible-white']}/>
        </header>
        <div className="footer__body">
          <div className="footer__info">
            <h2 className="footer__title h5 puddle-bg">Contact us</h2>
            <div className="footer__contacts">
              <p>
                Email: <a className="footer__contacts-link" href="mailto:info@positivus.com">info@positivus.com</a>
              </p>
              <p>
                Phone: <a className="footer__contacts-link" href="tel:5555678901">555-567-8901</a>
              </p>
              <p>
                Address: 1234 Main St
                Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>
          <Form className="footer__form">
            <Field
              className="form__filed"
              mods={['dark']}
              type="email"
              id="contact-email"
              name="email"
              label="Email"
              minLength={2}
              maxLength={30}
              title="Введите email в формате: Example@gmail.com"
              pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
              placeholder="Example@gmail.com"
              required
            />
          </Form>
        </div>
        <div className="footer__extra">
          <p className="footer__copyright">© 2023 Positivus. All Rights Reserved</p>
          <a
            className="footer__privacy-policy"
            href="/"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}

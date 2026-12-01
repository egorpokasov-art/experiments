import './Form.scss'
import Radios from "@/components/Radios";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default (props) => {
  const {
    className = '',
  } = props

  const blockClassName = 'form'

  return (
    <form
      className={`
        ${blockClassName} 
        ${className} 
      `}
      noValidate
      data-js-form=""
    >
      <Radios />
      <div className="form__body">
        <Field
          className="form__filed"
          type="text"
          id="name"
          name="name"
          label="Name"
          minLength={2}
          maxLength={30}
          placeholder="Jhon"
          required
        />
        <Field
          className="form__filed"
          type="email"
          id="email"
          name="email"
          label="Email"
          minLength={2}
          maxLength={30}
          title="Email введен некорректно. Введите email в формате: Example@gmail.com"
          pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
          placeholder="Exumple@gmail.com"
          required
        />
        <Field
          className="form__filed"
          id="message"
          name="message*"
          label="Message"
          maxLength={700}
          placeholder="Enter your message!"
          mods={['textarea']}
        />
      </div>
      <Button className="form__submit-button" type="submit" label="Send Message"/>
    </form>
  )
}
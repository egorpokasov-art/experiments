import './Radios.scss'
import Radio from "@/components/Radio";

export default () => {
  return (
    <fieldset className="contact-us__radios radios" data-js-form-field="">
      <legend className="visually-hidden">Request type</legend>

      <Radio label="Say Hi" checked/>
      <Radio label="Get a Quote"/>
      <span className="radios__error" data-js-form-field-error=""></span>
    </fieldset>
  )
}
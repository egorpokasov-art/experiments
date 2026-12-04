import './Field.scss'
import getModifiers from "@/scripts/utils/getModifiers.js";

export default (props) => {
  const {
    className = '',
    mods = [],
    type,
    label,
    id,
    ...rest
  } = props

  const isRequired = !!props.required
  const isInput = type !== undefined
  const Component = isInput ? 'input' : 'textarea'

  return (
    <div
      className={`
        field
        ${className} 
        ${getModifiers('field', mods)}
      `}
      data-js-form-field=""
    >
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <Component
        className={`field__control ${getModifiers('field__control', mods)}`}
        id={id}
        {...(isInput && { type })}
        aria-errormessage={`${id}-error`}
        {...rest}
      />
      {isRequired && (
        <span
          className="field__error"
          id={`${id}-error`}
          data-js-form-field-error=""
        ></span>
      )}
    </div>
  )
}
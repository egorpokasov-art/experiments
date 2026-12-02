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

  const blockClassName = 'field'
  const isRequired = !!props.required
  const isInput = type !== undefined
  const Component = isInput ? 'input' : 'textarea'

  return (
    <div
      className={`
        ${blockClassName} 
        ${className} 
        ${getModifiers(blockClassName, mods)}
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
import './Radio.scss'

export default (props) => {
  const {
    label,
    ...rest
  } = props

  return (
    <label className="radio">
      <input
        className="radio__input"
        name="request-type"
        type="radio"
        required
        {...rest}
      />
      <span className="radio__label">{label}</span>
    </label>
  )
}
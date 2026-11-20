import './BurgerButton.scss'

export default (props) => {
  const {
    className = '',
    label,
    ...rest
  } = props

  return (
    <button
      className={`burger-button ${className}`}
      type="button"
      title={label}
      aria-label={label}
      {...rest}
    >
      <span className="burger-button__line"></span>
    </button>
  )
}
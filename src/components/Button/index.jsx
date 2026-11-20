import './Button.scss'

export default (props) => {
  const {
    className = '',
    mods = [],
    type = 'button',
    label,
    href,
    target
  } = props

  const isLink = href !== undefined
  const Component = isLink ? 'a' : 'button'
  const linkProps = { href, target }
  const buttonProps = { type }
  const specificProps = isLink ? {...linkProps} : {...buttonProps}

  const getModifiers = (modifiers = []) => {
    return modifiers.map(mode => `button--${mode}`).join(' ')
  }

  return (
    <Component
      className={`button ${className} ${getModifiers(mods)}`}
      {...specificProps}
    >
      {label}
    </Component>
  )
}
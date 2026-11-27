import './Button.scss'
import getModifiers from "/src/scripts/utils/getModifiers.js";

export default (props) => {
  const {
    className = '',
    mods = [],
    type = 'button',
    label,
    href,
    target,
    ...rest
  } = props

  const blockClassName = 'button'
  const isLink = href !== undefined
  const Component = isLink ? 'a' : 'button'
  const linkProps = { href, target }
  const buttonProps = { type }
  const specificProps = isLink ? {...linkProps} : {...buttonProps}

  return (
    <Component
      className={`${blockClassName} ${className} ${getModifiers(blockClassName, mods)}`}
      {...specificProps}
      {...rest}
    >
      {label}
    </Component>
  )
}
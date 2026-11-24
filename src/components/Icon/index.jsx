import './Icon.scss'
import getModifiers from "/src/scripts/utils/getModifiers.js";

export default (props) => {
  const {
    className = '',
    iconName,
    mods = []
  } = props

  const blockClassName = 'icon'

  return (
    <span
      className={`
      ${blockClassName} 
      ${className} 
      ${getModifiers(blockClassName, mods)}
    `}
    >
      <svg
        className="icon__svg"
        width={50}
        height={50}
      >
        <use href={`sprites.svg#icon-${iconName}`}></use>
      </svg>
    </span>
  )
}
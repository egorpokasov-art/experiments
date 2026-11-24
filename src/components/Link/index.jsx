import './Link.scss'
import getModifiers from "/src/scripts/utils/getModifiers.js";
import Icon from "@/components/Icon";

export default (props) => {
  const {
    className = '',
    position = 'before',
    iconMods = [],
    mods = [],
    isHiddenOnMobile = false,
  } = props

  const blockClassName = 'link'

  return (
    <a
      className={`${blockClassName} ${className} ${getModifiers(blockClassName, mods)}`}
      href="/"
    >
      {position === 'before' && (
        <Icon className="link__icon" iconName="arrow-top-right" mods={iconMods}/>
      )}
      <span
        className={`link__label ${isHiddenOnMobile && 'hidden-mobile'}`}
      >
        Learn more
      </span>
      {position === 'after' && (
        <Icon className="link__icon" iconName="arrow-top-right" mods={iconMods}/>
      )}
    </a>
  )
}
import './Socials.scss'
import Icon from "@/components/Icon";
import getModifiers from "@/scripts/utils/getModifiers.js";

export default (props) => {
  const {
    className = '',
    mods = []
  } = props
  const listItems = [
    {
      id: 1,
      iconName: 'linked-in_alt',
    },
    {
      id: 2,
      iconName: 'facebook'
    },
    {
      id: 3,
      iconName: 'twitter'
    },
  ]

  return (
    <div className={`soc1als ${getModifiers('soc1als', mods)} ${className}`}>
      <ul className="soc1als__list">
        {listItems.map(({ id, iconName }) => (
          <li className="soc1als__item" key={id}>
            <a
              className="soc1als__link"
              href="/"
              aria-label={iconName}
            >
              <Icon className="soc1als__icon" iconName={iconName} mods={['white']}/>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
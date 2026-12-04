import './Socials.scss'
import Icon from "@/components/Icon";

export default () => {
  const listItems = [
    {
      id: 1,
      iconName: 'linked-in_black',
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
    <div className="soc1als">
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
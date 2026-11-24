import './ServiceCard.scss'
import getModifiers from "@/scripts/utils/getModifiers.js";
import Link from "@/components/Link";

export default (props) => {
  const {
    variant,
    titles = [],
    image
  } = props

  const blockClasses = {
    puddleBg: 'puddle-bg',
    serviceCard: 'service-card',
  }

  const variants = {
    accent: {
      puddleBg: ['white'],
    },
    black: {
      puddleBg: ['white'],
      link: ['white'],
      icon: ['white']
    },
  }

  const cardMod = variant ? [variant] : []
  const styles = variants[variant] ?? {}

  return (
    <div className={`
      ${blockClasses.serviceCard} 
      ${getModifiers(blockClasses.serviceCard, cardMod)}
    `}>
      <h3 className="service-card__title">
        {titles.map((title) => (
          <span
            className={`
              ${blockClasses.puddleBg} 
              ${getModifiers(blockClasses.puddleBg, styles.puddleBg ?? [])}
            `}
            key={title}
          >
            {title.trim()}
          </span>
        ))}
      </h3>
      <Link
        className="service-card__link"
        mods={styles.link}
        iconMods={styles.icon}
        isHiddenOnMobile
      />
      <img
        className="service-card__image"
        src={`/src/assets/images/services/${image}.png`}
        alt=""
        width={210}
        height={170}
        loading="lazy"
      />
    </div>
  )
}
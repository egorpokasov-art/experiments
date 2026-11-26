import './TeamCard.scss'
import Icon from "@/components/Icon";

export default (props) => {
  const {
    name,
    post,
    description,
    image,
  } = props

  return (
    <div className="team-card">
      <header className="team-card__header">
        <img
          className="team-card__image"
          src={`/src/assets/images/team/${image}.svg`}
          alt=""
          width={102}
          height={102}
          loading="lazy"
        />
        <dl className="team-card__person-info">
          <dt className="team-card__name">{name}</dt>
          <dd className="team-card__post">{post}</dd>
        </dl>
        <Icon className="team-card__icon" iconName="linked-in" mods={['circle-s']}/>
      </header>
      <div className="team-card__description">
        <p>{description}</p>
      </div>
    </div>
  )
}
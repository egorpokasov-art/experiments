import './Logo.scss'

export default (props) => {
  const {
    className = '',
    logo = 'logo'
  } = props

  return (
    <a className={`logo ${className}`} href="/">
      <img
        className={`logo__image`}
        src={`/src/assets/images/${logo}.svg`} // не работает алиас
        alt="Positivus logo"
        width={220}
        height={56}
      />
    </a>
  )
}
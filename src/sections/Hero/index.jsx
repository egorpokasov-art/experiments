import './Hero.scss'
import Button from "@/components/Button";

export default () => {
  const listItems = [
    {
      image: 1,
      description: 'Amazon',
    },
    {
      image: 2,
      description: 'Dribble',
    },
    {
      image: 3,
      description: 'Hubspot',
    },
    {
      image: 4,
      description: 'Netflix',
    },
    {
      image: 5,
      description: 'Notion',
    },
    {
      image: 6,
      description: 'Zoom',
    }
  ]

  return (
    <section className="hero">
      <div className="hero__main container">
        <div className="hero__body">
          <h1 className="hero__title">
            Navigating the digital landscape for success
          </h1>
          <div className="hero__description">
            <p>
              Our digital marketing agency helps businesses grow and succeed online
              through a range of services including SEO, PPC,
              social media marketing, and content creation.
            </p>
          </div>
          <Button className="hero__button" label="Book a consultation"/>
        </div>
        <img
          className="hero__image"
          src="/src/assets/images/hero/1.svg"
          alt=""
          width={600} height={515} loading="eager"
        />
      </div>
      <div className="hero__partners">
        <h2 className="visually-hidden">Our partners</h2>

        <ul className="hero__partners-list container">
          {listItems.map(({ image, description }, index) => (
            <li className="hero__partners-item" key={index}>
              <img
                className="hero__partners-image"
                src={`/src/assets/images/hero/partners/${image}.svg`}
                alt={description}
                width={124}
                height={48}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
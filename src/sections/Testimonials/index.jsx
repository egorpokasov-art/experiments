import './Testimonials.scss'
import Icon from "@/components/Icon";

export default () => {
  const testimonialsItems = [
    {
      description: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'John Smith',
      post: 'Marketing Director at XYZ Corp',
    },
    {
      description: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'Sam Burt',
      post: 'Marketing Director at XYZ Corp',
    },
    {
      description: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'Matthew Gonzales',
      post: 'Marketing Director at XYZ Corp',
    },
    {
      description: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'Daniel Roth',
      post: 'Marketing Director at XYZ Corp',
    },
    {
      description: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'Edward Brod',
      post: 'Marketing Director at XYZ Corp',
    },
  ]
  const paginationButtons = [
    { id: 1 },
    { id: 2, isActive: true },
    { id: 3 },
    { id: 4 },
    { id: 5 },
  ]
  const previousButtonTitle = 'Show previous slide'
  const nextButtonTitle = 'Show next slide'

  return (
    <div className="testimonials" data-js-slider="">
      <div className="testimonials__slider">
        <ul className="testimonials__slider-list" data-js-slider-container="">
          {testimonialsItems.map(({ name, post, description }, index) => (
            <li className="testimonials__slider-item" key={index} data-js-slider-slide="">
              <blockquote className="testimonials-card">
                <div className="testimonials-card__description">
                  <p>{description}</p>
                </div>
                <footer className="testimonials-card__footer">
                  <cite className="testimonials-card__name h5">{name}</cite>
                  <cite className="testimonials-card__post">{post}</cite>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
      <div className="testimonials__actions">
        <button
          className="testimonials__button"
          type="button"
          title={previousButtonTitle}
          aria-label={previousButtonTitle}
          data-js-slider-previous-button=""
        >
          <Icon
            className="testimonials__button-icon"
            iconName="slide-arrow-left"
            mods={['transparent']}
          />
        </button>
        <div className="testimonials__pagination pagination">
          {paginationButtons.map(({ id, isActive }) => (
            <button
              key={id}
              className={`pagination__button testimonials__pagination-button ${isActive ? 'is-active' : ''}`}
              type="button"
              aria-label={`Show ${1} slide`}
              data-js-slider-pagination-button=""
            >
              <Icon
                className="pagination__icon"
                iconName="pagination-star"
                mods={['transparent']}
              />
            </button>
          ))}
        </div>
        <button
          className="testimonials__button testimonials__button--next"
          type="button"
          title={nextButtonTitle}
          aria-label={nextButtonTitle}
          data-js-slider-next-button=""
        >
          <Icon
            className="testimonials__button-icon"
            iconName="slide-arrow-left"
            mods={['mirrored', 'transparent']}
          />
        </button>
      </div>
    </div>
  )
}
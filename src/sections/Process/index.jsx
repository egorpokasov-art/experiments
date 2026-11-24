import './Process.scss'

export default () => {
  const accordionItems = [
    {
      id: 1,
      title: 'Consultation',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience, and current marketing efforts. 
        This will allow us to understand your needs and tailor our services 
        to best fit your requirements.
      `,
      open: true,
    },
    {
      id: 2,
      title: 'Research and Strategy Development',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience. We will discuss your business goals 
        and objectives, target audience, and current marketing efforts. 
        This will allow us to understand your needs.
      `,
    },
    {
      id: 3,
      title: 'Implementation',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience, and current marketing efforts. 
        This will allow us to understand.
      `,
    },
    {
      id: 4,
      title: 'Monitoring and Optimization',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience, and current marketing efforts.
      `,
    },
    {
      id: 5,
      title: 'Reporting and Communication',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience, and current marketing efforts. 
        This will allow us to understand your needs and tailor our services 
        to best fit your requirements.
      `,
    },
    {
      id: 6,
      title: 'Continual Improvement',
      description: `
        During the initial consultation, we will discuss your business goals 
        and objectives, target audience, and current marketing efforts. 
        This will allow us to understand.
      `,
    },
  ]

  return (
    <div className="process">
      <ol className="process__list">
        {accordionItems.map(({ id, title, description, open }) => (
          <li className="process__item" key={id}>
            <div className="process__accordion">
              <details
                className="process__accordion-details"
                open={open ?? false}
                name="faq"
              >
                <summary className="process__accordion-summary">
                  <h3 className="process__accordion-title h4">
                    <span
                      aria-details={`faq-${id}`}
                      role="term"
                    >
                      {title}
                    </span>
                  </h3>
                  <span className="process__accordion-indicator"></span>
                </summary>
              </details>
              <div
                className="process__accordion-body"
                role="definition"
                id={`faq-${id}`}
              >
                <div className="process__accordion-content">
                  <div className="process__accordion-description">
                    <p>
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
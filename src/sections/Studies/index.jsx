import './Studies.scss'
import Link from "@/components/Link";

export default () => {
  const listItems = [
    {
      description: `
        For a B2B software company, we developed an SEO strategy that resulted 
        in a first page ranking for key keywords and a 200% increase in organic traffic.
      `,
    },
    {
      description: `
        For a national retail chain, we created a social media marketing campaign 
        that increased followers by 25% and generated a 20% increase in online sales.
      `,
    },
    {
      description: `
        For a local restaurant, we implemented a targeted PPC campaign that 
        resulted in a 50% increase in website traffic and a 25% increase in sales.
      `,
    },
  ]

  return (
    <div className="studies">
      <ul className="studies__list">
        {listItems.map(({ description }, index) => (
          <li className="studies__item" key={index}>
            <div className="studies__description">
              <p>
                {description}
              </p>
            </div>
            <Link
              className="studies__link"
              mods={['accent']}
              position="after"
              iconMods={['transparent']}
              isHiddenOnMobile={false}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
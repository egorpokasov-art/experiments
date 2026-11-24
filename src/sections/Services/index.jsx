import './Services.scss'
import ServiceCard from "@/components/ServiceCard";
import Banner from "@/components/Banner";

export default () => {
  const serviceCards = [
    {
      id: 1,
      titles: ["Search engine", "optimization"],
      image: "1",
    },
    {
      id: 2,
      variant: 'accent',
      titles: ["Pay-per-click", "advertising"],
      image: "2",
    },
    {
      id: 3,
      variant: 'black',
      titles: ["Social Media", "Marketing"],
      image: "3",
    },
    {
      id: 4,
      titles: ["Email", "Marketing"],
      image: "4",
    },
    {
      id: 5,
      variant: 'accent',
      titles: ["Content", "Creation"],
      image: "5",
    },
    {
      id: 6,
      variant: 'black',
      titles: ["Analytics and", "Tracking"],
      image: "6",
    },
  ]

  return (
    <div className="services">
      <ul className="services__list grid">
        {serviceCards.map(({ id, variant, titles, image }) => (
          <li className="services__item" key={id}>
            <ServiceCard
              variant={variant}
              titles={titles}
              image={image}
            />
          </li>
        ))}
      </ul>
      <Banner />
    </div>
  )
}
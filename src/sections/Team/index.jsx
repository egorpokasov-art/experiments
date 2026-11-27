import './Team.scss'
import TeamCard from "@/components/TeamCard";
import Button from "@/components/Button";

export default () => {
  const listItems = [
    {
      id: 1,
      name: 'John Smith',
      post: 'CEO and Founder',
      description: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
      image: 1,
    },
    {
      id: 2,
      name: 'Jane Doe',
      post: 'Director of Operations',
      description: '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
      image: 2,
    },
    {
      id: 3,
      name: 'Michael Brown',
      post: 'Senior SEO Specialist',
      description: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
      image: 3,
    },
    {
      id: 4,
      name: 'Emily Johnson',
      post: 'PPC Manager',
      description: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
      image: 4,
    },
    {
      id: 5,
      name: 'Brian Williams',
      post: 'Social Media Specialist',
      description: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
      image: 5,
    },
    {
      id: 6,
      name: 'Sarah Kim',
      post: 'Content Creator',
      description: '2+ years of experience in writing and editing skilled in creating compelling, SEO-optimized content for various industries',
      image: 6,
    },
    {
      id: 7,
      name: 'Andrew Vance',
      post: 'Content Creator',
      description: '2+ years of experience in writing and editing skilled in creating compelling, SEO-optimized content for various industries',
      image: 3,
    },
    {
      id: 8,
      name: 'Clara Sterling',
      post: 'Content Creator',
      description: '2+ years of experience in writing and editing skilled in creating compelling, SEO-optimized content for various industries',
      image: 4,
    },
    {
      id: 9,
      name: 'Julian Mercer',
      post: 'Content Creator',
      description: '2+ years of experience in writing and editing skilled in creating compelling, SEO-optimized content for various industries',
      image: 2,
    },
  ]
  const visibleItemsLimit = 6
  const visibleItems = listItems.slice(0, visibleItemsLimit)
  const hiddenItems = listItems.slice(visibleItemsLimit)

  return (
    <div className="team" data-js-expandable-content="">
      <ul className="team__list grid grid--3-cols">
        {visibleItems.map((item) => (
          <li className="team__item" key={item.id}>
            <TeamCard {...item}/>
          </li>
        ))}
      </ul>
      <div className="team__wrapper" data-js-expandable-content-wrapper="">
        <ul className="team__list grid grid--3-cols">
          {hiddenItems.map((item) => (
            <li className="team__item" key={item.id}>
              <TeamCard {...item}/>
            </li>
          ))}
        </ul>
      </div>
      <Button
        className="team__button"
        label="See all team"
        aria-expanded={false}
        data-js-expandable-content-button=""
      />
    </div>
  )
}
import './Banner.scss'
import Button from "@/components/Button";

export default () => {
  return (
    <div className="banner">
      <div className="banner__body">
        <h2 className="banner__title h3">Let’s make things happen</h2>
        <div className="banner__description">
          <p>
            Contact us today to learn more about how our digital marketing services
            can help your business grow and succeed online.
          </p>
        </div>
        <Button
          className="banner__link"
          label="Get your free proposal"
          href="#contact-us-section"
        />
      </div>
      <img
        className="banner__image hidden-tablet"
        src="/src/assets/images/banner/1.svg"
        alt=""
        width={359}
        height={394}
        loading="lazy"
      />
    </div>
  )
}
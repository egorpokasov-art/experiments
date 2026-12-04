import './FooterForm.scss'
import Button from "@/components/Button";

export default (props) => {
  const {
    className = '',
    children,
  } = props

  return (
    <form
      className={`${className}`}
      data-js-form=""
    >
      {children}
      <Button
        label="Subscribe to news"
        mods={['accent']}
      />
    </form>
  )
}
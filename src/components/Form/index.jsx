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
      noValidate
    >
      {children}
      <Button
        type="submit"
        label="Subscribe to news"
        mods={['accent']}
      />
    </form>
  )
}
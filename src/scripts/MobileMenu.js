const rootSelector = '[data-js-header]'

class MobileMenu {
  selectors = {
    root: rootSelector,
    button: '[data-js-header-burger-button]',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock'
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)
    this.buttonElement = this.rootElement.querySelector(this.selectors.button)
    this.bindEvents()
  }

  onButtonClick = () => {
    this.buttonElement.classList.toggle(this.stateClasses.isActive)
    document.documentElement.classList.toggle(this.stateClasses.isLock)

    const isActive = this.buttonElement.classList.contains(this.stateClasses.isActive)

    this.buttonElement.setAttribute(this.stateAttributes.ariaExpanded, isActive.toString())
  }

  bindEvents() {
    this.buttonElement.addEventListener('click', this.onButtonClick)
  }
}

export default MobileMenu
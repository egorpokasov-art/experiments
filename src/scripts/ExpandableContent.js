const rootSelector = '[data-js-expandable-content=""]'

class ExpandableContent {
  selectors = {
    root: rootSelector,
    wrapper: '[data-js-expandable-content-wrapper=""]',
    button: '[data-js-expandable-content-button=""]',
  }

  stateClasses = {
    isExpanded: 'is-expanded',
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
  }

  constructor(rootElement) {
    this.rootElement = rootElement
    this.wrapperElement = this.rootElement.querySelector(this.selectors.wrapper)
    this.buttonElement = this.rootElement.querySelector(this.selectors.button)
    this.bindEvents()
  }

  onButtonClick = () => {
    const isExpanded = this.buttonElement.getAttribute(this.stateAttributes.ariaExpanded) === 'true'

    this.buttonElement.setAttribute(this.stateAttributes.ariaExpanded, !isExpanded)
    this.wrapperElement.classList.toggle(this.stateClasses.isExpanded, !isExpanded)

    this.buttonElement.textContent = !isExpanded ? 'Collapse' : 'See all team'
  }

  bindEvents() {
    this.buttonElement.addEventListener('click', this.onButtonClick)
  }
}

class ExpandableContentCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector)
      .forEach(rootElement => new ExpandableContent(rootElement))
  }
}

export default ExpandableContentCollection
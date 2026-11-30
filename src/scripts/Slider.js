const rootSelector = '[data-js-slider=""]'

class Slider {
  selectors = {
    root: rootSelector,
    container: '[data-js-slider-container=""]',
    slide: '[data-js-slider-slide=""]',
    previousButton: '[data-js-slider-previous-button=""]',
    nextButton: '[data-js-slider-next-button=""]',
    paginationButton: '[data-js-slider-pagination-button=""]',
  }

  stateClasses = {
    isActive: 'is-active',
    isDisabled: 'is-disabled',
  }

  isOnObserved = true

  constructor(rootElement) {
    this.rootElement = rootElement
    this.containerElement = this.rootElement.querySelector(this.selectors.container)
    this.slideElements = this.rootElement.querySelectorAll(this.selectors.slide)
    this.previousButtonElement = this.rootElement.querySelector(this.selectors.previousButton)
    this.nextButtonElement = this.rootElement.querySelector(this.selectors.nextButton)
    this.paginationButtonElements = this.rootElement.querySelectorAll(this.selectors.paginationButton)
    this.initialState = {
      activeSlideIndex: [...this.paginationButtonElements].findIndex(element => {
        return element.classList.contains(this.stateClasses.isActive)
      })
    }
    this.state = this.getProxyState()
    this.observer = null
    this.initObserver()
    this.activatePaginationButton()
    this.scrollSlide()
    this.bindEvents()
  }

  getProxyState() {
    return new Proxy(this.initialState, {
      get: (target, prop) => {
        return target[prop]
      },
      set: (target, prop, newValue) => {
        const oldValue = target[prop]

        if (oldValue !== newValue) {
          target[prop] = newValue
          this.activatePaginationButton()

          if (!this.isOnObserved) {
            this.scrollSlide()
          }
        }

        return true
      }
    })
  }

  getRootMargin() {
    const containerCenterX = this.containerElement.offsetWidth / 2
    const slideCenterX = this.slideElements[0].offsetWidth / 2

    const leftPoint = containerCenterX - slideCenterX

    this.containerElement.style.setProperty(
      '--calculatedPaddingInline',
      `${leftPoint}px`
    )

    return `0px -${leftPoint}px 0px -${leftPoint}px`
  }

  initObserver() {
    const isTouchDevice =
      window.navigator.maxTouchPoints > 0 ||
      window.matchMedia('pointer: coarse').matches

    const options = {
      root: this.containerElement,
      rootMargin: this.getRootMargin(),
      threshold: 0.6,
    }

    if (isTouchDevice) {
      this.observer = new IntersectionObserver(this.onObserve, options)
      this.slideElements.forEach(element => this.observer.observe(element))
    }
  }

  onObserve = (entries) => {
    if (!this.isOnObserved) {
      return
    }

    console.log('Сработал обзервер')

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        this.isOnObserved = true

        this.state.activeSlideIndex = [...this.slideElements]
          .findIndex(element => entry.target === element)
      }
    })
  }

  scrollSlide() {
    const { left: containerLeft, width: containerWidth } = this.containerElement.getBoundingClientRect()
    const { left: slideLeft, width: slideWidth } = this.slideElements[this.state.activeSlideIndex].getBoundingClientRect()

    const scrollLeft =
      this.containerElement.scrollLeft + (slideLeft - containerLeft) - (containerWidth / 2 - slideWidth / 2)

    this.containerElement.scrollTo({
      left: scrollLeft,
      behavior: 'smooth',
    })
  }

  activatePaginationButton() {
    this.paginationButtonElements.forEach((element, index) => {
      const isActive = this.state.activeSlideIndex === index

      element.classList.toggle(this.stateClasses.isActive, isActive)
    })
  }

  toggleSideButtonsState() {
    const limitStartIndex = 0
    const limitEndIndex = this.paginationButtonElements.length - 1
    const isNotLimitIndex = ![limitStartIndex, limitEndIndex].includes(this.state.activeSlideIndex)

    if (isNotLimitIndex) {
      this.previousButtonElement.classList.remove(this.stateClasses.isDisabled)
      this.nextButtonElement.classList.remove(this.stateClasses.isDisabled)
    }

    if (this.state.activeSlideIndex === limitStartIndex) {
      this.previousButtonElement.classList.add(this.stateClasses.isDisabled)
      this.nextButtonElement.classList.remove(this.stateClasses.isDisabled)
    }

    if (this.state.activeSlideIndex === limitEndIndex) {
      this.nextButtonElement.classList.add(this.stateClasses.isDisabled)
      this.previousButtonElement.classList.remove(this.stateClasses.isDisabled)
    }
  }

  onPreviousButtonClick = () => {
    const limitIndex = 0

    if (this.state.activeSlideIndex !== limitIndex) {
      this.state.activeSlideIndex = this.state.activeSlideIndex - 1
    }
  }

  onNextButtonClick = () => {
    const limitIndex = this.paginationButtonElements.length - 1

    if (this.state.activeSlideIndex !== limitIndex) {
      this.state.activeSlideIndex = this.state.activeSlideIndex + 1
    }
  }

  onPaginationButtonClick = (paginationButtonElement) => {
    this.state.activeSlideIndex = [...this.paginationButtonElements]
      .findIndex((element) => element === paginationButtonElement)
  }

  onScrollEnd = () => {
    this.observer?.takeRecords()
    this.isOnObserved = true
  }

  onClick = ({ target }) => {
    const isPreviousButtonClick = target.matches(this.selectors.previousButton)
    const isNextButtonClick = target.matches(this.selectors.nextButton)
    const isPaginationButtonClick = target.matches(this.selectors.paginationButton)

    if (!isPreviousButtonClick && !isNextButtonClick && !isPaginationButtonClick) {
      return
    }

    this.isOnObserved = false

    if (isPreviousButtonClick) {
      this.onPreviousButtonClick()
    } else if (isNextButtonClick) {
      this.onNextButtonClick()
    } else if (isPaginationButtonClick) {
      this.onPaginationButtonClick(target)
    }

    if (isPreviousButtonClick || isNextButtonClick || isPaginationButtonClick) {
      this.toggleSideButtonsState()
    }
  }

  bindEvents() {
    this.rootElement.addEventListener('click', this.onClick)
    this.containerElement.addEventListener('scrollend', this.onScrollEnd)
  }
}

class SliderCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector)
      .forEach(rootElement => new Slider(rootElement))
  }
}

export default SliderCollection
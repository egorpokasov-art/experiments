const rootSelector = '[data-js-form=""]'

class FormValidation {
  selectors = {
    root: rootSelector,
    field: '[data-js-form-field=""]',
    fieldError: '[data-js-form-field-error=""]',
  }

  stateClasses = {
    isInvalid: 'is-invalid',
  }

  errorMessages = {
    valueMissing: () => 'Пожалуйста, заполните это поле.',
    patternMismatch: ({ title }) => title ?? 'Данные заполнены некорректно.',
    tooLong: ({ maxLength }) => `Максимально количество символов - ${maxLength}.`,
    tooShort: ({ minLength }) => `Минимальное количество символов - ${minLength}.`,
  }

  constructor(rootElement) {
    this.rootElement = rootElement
    this.bindEvents()
  }

  toggleClassIsInvalid(fieldControlElement, isValid) {
    fieldControlElement.classList.toggle(this.stateClasses.isInvalid, !isValid)
  }

  renderErrors(fieldControlElement, errorMessages) {
    const filedElement = fieldControlElement.closest(this.selectors.field)
    const fieldErrorElement = filedElement.querySelector(this.selectors.fieldError)

    fieldErrorElement.innerHTML = errorMessages.map(errorMessage => `
      <span>${errorMessage}</span>
    `).join('')
  }

  getErrorMessages(fieldControlElement) {
    const errors = fieldControlElement.validity
    const errorMessages = []

    Object.entries(this.errorMessages).forEach(([errorType, errorMessage]) => {
      if (errors[errorType]) {
        errorMessages.push(errorMessage(fieldControlElement))
      }
    })

    return errorMessages
  }

  validateField(fieldControlElement) {
    const errorMessages = this.getErrorMessages(fieldControlElement)
    const isValid = errorMessages.length === 0

    fieldControlElement.ariaInvalid = !isValid
    this.toggleClassIsInvalid(fieldControlElement, isValid)
    this.renderErrors(fieldControlElement, errorMessages)

    return isValid
  }

  onBlur = ({ target }) => {
    const isRequired = target.required

    if (isRequired) {
      this.validateField(target)
    }
  }

  onChange = ({ target }) => {
    const isRequired = target.required
    const isToggleType = ['radio', 'checkbox'].includes(target.type)

    if (isRequired && isToggleType) {
      this.validateField(target)
    }
  }

  onSubmit = (event) => {
    const { target } = event
    const isFormElement = target.matches(this.selectors.root)
    let isFormValid = true
    let firstInvalidFieldElement = null

    if (!isFormElement) return

    const requiredFields = [...target.elements].filter(({ required }) => required)

    requiredFields.forEach(field => {
      const isValid = this.validateField(field)

      if (!isValid) {
        isFormValid = false

        if (!firstInvalidFieldElement) {
          firstInvalidFieldElement = field
        }
      }
    })

    if (!isFormValid) {
      event.preventDefault()
      firstInvalidFieldElement.focus()
    }
  }

  bindEvents() {
    this.rootElement.addEventListener('blur', this.onBlur, true)
    this.rootElement.addEventListener('change', this.onChange)
    this.rootElement.addEventListener('submit', this.onSubmit)
  }
}

class FormValidationCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector)
      .forEach(rootElement => new FormValidation(rootElement))
  }
}

export default FormValidationCollection
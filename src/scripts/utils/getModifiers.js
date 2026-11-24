const getModifiers = (blockName, modifiers) => {
  return modifiers.map(modifier => `${blockName}--${modifier}`).join(' ')
}

export default getModifiers
// Class Component
export class Component {
  constructor(props = {}) {
    this.props = props
    this.element = null
  }

  // Fallback/placeholder method for component to overwrite
  render() {
    throw new Error("Component must have a render method!")
  }

  mount(container) {
    this.element = this.render()
    container.appendChild(this.element)
  }
}
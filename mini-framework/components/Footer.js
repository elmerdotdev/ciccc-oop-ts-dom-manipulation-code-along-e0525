import { Component } from "../common/Component.js";

export class Footer extends Component {
  render() {
    const footer = document.createElement('footer')
    footer.innerHTML = `
      <p>Copyright ${this.props.year}. All rights reserved.</p>
    `

    return footer
  }
}
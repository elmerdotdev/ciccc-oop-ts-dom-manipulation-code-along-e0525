import { Component } from "../common/Component.js";

export class About extends Component {
  render() {
    const section = document.createElement('section')
    section.id = "about"
    section.classList.add("about-section")
    section.innerHTML = `
      <h2>About ${this.props.firstname} ${this.props.lastname}</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, necessitatibus nemo, doloribus dignissimos eveniet nobis fuga, minus modi error dolore quis. Vero odio velit, nihil nesciunt placeat aut, esse suscipit aliquid optio, molestiae expedita? A nesciunt sapiente, ipsum, incidunt magni molestias qui iure reprehenderit, ab ad velit quibusdam tempora laborum.</p>
    `

    return section
  }
}
import { Component } from "../common/Component.js";

export class Projects extends Component {
  render() {
    const section = document.createElement("section")
    section.id = "projects"
    section.classList.add("projects-section")
    section.innerHTML = `
      <h2>Projects</h2>
      <ul>
        <li>Project 1 - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis adipisci alias aliquam. Magni inventore qui optio deserunt earum illo at!</li>
        <li>Project 2 - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis adipisci alias aliquam. Magni inventore qui optio deserunt earum illo at!</li>
        <li>Project 3 - Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis adipisci alias aliquam. Magni inventore qui optio deserunt earum illo at!</li>
      </ul>
    `

    return section
  }
}
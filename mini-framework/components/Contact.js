import { Component } from "../common/Component.js";

export class Contact extends Component {
  render() {
    const section = document.createElement('section')
    section.id = "contact"
    section.classList.add("contact-section")
    section.innerHTML = `
      <h2>Contact Me</h2>
      <form>
        <textarea name="message" placeholder="Enter your message..."></textarea>
        <button type="submit">Send</button>
      </form>
    `

    return section
  }
}
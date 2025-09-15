import { Component } from "../common/Component.js";

export class Navigation extends Component {
  render() {
    const navigation = document.createElement('nav')
    navigation.innerHTML = `
      <menu>
        <li><a href="#about">About Me</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact Me</a></li>
      </menu>
    `

    return navigation
  }
}
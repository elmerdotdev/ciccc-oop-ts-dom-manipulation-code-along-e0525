// Import App component
import { App } from "./components/App.js";

// Assign app element to a variable
const root = document.getElementById("root")

// Create App instance
const app = new App()

// Mount App into the root element
app.mount(root)
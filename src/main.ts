/*import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)*/
// 1. Définition du contrat de données
interface Task {
  id: string;
  text: string;
  completed: boolean;
}

// 2. Sélection des éléments du DOM (Typage fort)
const taskForm = document.querySelector<HTMLFormElement>("#task-form")!;
const taskInput = document.querySelector<HTMLInputElement>("#task-input")!;
const taskList = document.querySelector<HTMLUListElement>("#task-list")!;

// 3. État initial (State)
let tasks: Task[] = [];

console.log("Structure TaskMaster Pro initialisée !");

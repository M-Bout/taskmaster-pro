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
//let tasks: Task[] = [];
// On essaie de récupérer les tâches stockées, sinon on part sur un tableau vide
let tasks: Task[] = loadTasks();

// On affiche chaque tâche chargée au démarrage
tasks.forEach(renderTask);

function loadTasks(): Task[] {
  const taskJSON = localStorage.getItem("TASKS");
  if (taskJSON === null) return []; // Rien en mémoire ? On renvoie un tableau vide
  return JSON.parse(taskJSON); // Sinon on transforme le JSON en objets TS
}
//** */
console.log("Structure TaskMaster Pro initialisée !");

function renderTask(task: Task): void {
  // Création de l'élément de liste <li>
  const li = document.createElement("li");

  // Création d'une checkbox pour marquer comme fini
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  // Création du texte de la tâche
  const textNode = document.createTextNode(task.text);

  // On assemble le tout
  li.append(checkbox, textNode);

  // On l'ajoute à notre <ul> dans le HTML
  taskList.append(li);
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const newTask: Task = {
    id: crypto.randomUUID(),
    text: taskText,
    completed: false,
  };

  tasks.push(newTask);

  // NOUVEAU : On affiche la tâche immédiatement
  renderTask(newTask);

  saveTasks(); // <--- Sauv LocalStrg

  taskInput.value = "";
});
// La fonction de sauvegarde
function saveTasks(): void {
  localStorage.setItem("TASKS", JSON.stringify(tasks));
}

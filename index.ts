
function generateId(): string {
    return Math.random().toString(36).substring(2, 9);
}

type Todo = {
    id: string;
    title: string;
    completed: boolean;
};

let todos: Todo[] = [];

let nextId = 0;

function addTodo(title: string): void {
    const newTodo: Todo = {
        id: generateId(),
        title,
        completed: false
    };
    todos.push(newTodo);
}

function listTodos(): void {
    console.log("Your TODO List: ")
    todos.forEach(todo => {
        console.log(`${todo.id}: ${todo.title} [${todo.completed ? "✅" : "❌"}]`);
    });
}

function toggleTodo(id: string): void {
    const todo = todos.find(t => t.id === id)
    if (todo) {
        todo.completed = !todo.completed;
    } else {
        console.log("Task Not Found!");
    }
}

function deleteTodo(id: string): void {
    const before = todos.length;
    todos = todos.filter(t => t.id !== id);
    if (before === todos.length) {
        console.log("Couldnt find the task")
    } else {
        console.log("Task removed");
    }

}


addTodo("Learn TypeScript");
addTodo("Build a small project");
listTodos();
toggleTodo(todos[0]!.id);
deleteTodo(todos[1]!.id);

listTodos();




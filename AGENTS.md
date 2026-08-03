# Todo App Documentation

## Todo Shape
Each Todo object in the application has the following structure:
```javascript
{
  id: string,          // Unique identifier for the todo (e.g., Date.now().toString())
  text: string,        // The text content of the task
  owner: string,       // The user who created the task (defaults to "me")
  assignedTo: string,  // The user assigned to the task
  done: boolean,       // Whether the task is completed
  createdAt: number    // Timestamp when the task was created (Date.now())
}
```

## Context API (`TodoContext`)
The `TodoContext` provides the following state and functions:
- `todos`: Array of Todo objects.
- `currentUser`: String, hardcoded to `"me"`.
- `addTodo(text, assignedTo)`: Creates a new todo. `owner` is set to `currentUser` by default.
- `toggleTodo(id)`: Toggles the `done` status of the todo with the given `id`.
- `removeTodo(id)`: Permanently deletes the todo with the given `id`.
- `editTodo(id, newText)`: Updates the text of the todo with the given `id`.
- `reassignTodo(id, newAssignee)`: Updates the `assignedTo` field of the todo with the given `id`.

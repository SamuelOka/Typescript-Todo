import { useReducer } from "react";

export interface Todo {
  id: number;
  task: string;
  done: boolean;
}
type Action =
  | { type: "add"; payload: string }
  | { type: "remove"; payload: number }
  | { type: "done"; payload: number };

function TodoReducer(state: Todo[], action: Action) {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), task: action.payload, done: false }];
    case "done":
      return state.map((todoIT) =>
        todoIT.id === action.payload ? { ...state, done: true } : todoIT,
      );
    case "remove":
      return state.filter((todoIT) => todoIT.id !== action.payload);

    default:
      break;
  }
}

function TodoProvider() {
  const [state, dispatch] = useReducer(TodoReducer, []);
  return <p></p>;
}

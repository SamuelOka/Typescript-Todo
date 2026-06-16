import { count } from "console";
import { div } from "framer-motion/client";
import { useReducer } from "react";

export interface Todo {
  id: number;
  task: string;
  done: boolean;
}
export type Action =
  | { type: "add"; payload: string }
  | { type: "remove"; payload: number }
  | { type: "done"; payload: number }
  | { type: "edit"; payload: { id: number; task: string } };

export function TodoReducer(state: Todo[], action: Action) {
  const { type } = action;
  switch (type) {
    case "add":
      return [...state, { id: Date.now(), task: action.payload, done: false }];
    case "done":
      return state.map((todoIT) =>
        todoIT.id === action.payload
          ? { ...todoIT, done: !todoIT.done }
          : todoIT,
      );
    case "remove":
      return state.filter((todoIT) => todoIT.id !== action.payload);
    case "edit":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, task: action.payload.task } : t,
      );
    default:
      return state;
      break;
  }
}
// interface State {
//   count: number;
//   error: string | null;
// }
// interface Action {
//   type: "increment" | "decrement";
// }
// function reducer(state: State, action: Action) {
//   const { type } = action;
//   switch (type) {
//     case "increment": {
//       return { ...state, count: state.count + 1 };
//     }

//     case "decrement": {
//       return { ...state, count: state.count - 1 };
//     }

//     default:
//       break;
//   }
// }
// export function Learning() {
//   const [state, dispatch] = useReducer(reducer, { count: 0, error: null });

//   return (
//     <div>
//       <div>count: {state.count}</div>
//       {state.error && <div> {state.error}</div>}
//       <div className=" flex gap-2">
//         {" "}
//         <button
//           className="mb-2 bg-white p-2 rounded-2xl"
//           onClick={() => dispatch({ type: "increment" })}
//         >
//           increment
//         </button>
//         <button
//           className="mb-2 bg-red-300 p-2 rounded-2xl"
//           onClick={() => dispatch({ type: "decrement" })}
//         >
//           decrement
//         </button>
//       </div>
//     </div>
//   );
// }

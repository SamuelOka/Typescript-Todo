"use client";
import React, { useEffect, useReducer, useRef } from "react";
import { useState } from "react";
import { Todo, TodoReducer, Action } from "./module";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import { MdDone } from "react-icons/md";
import { LiaHackerNewsSquare } from "react-icons/lia";

function loadData() {
  if (typeof window === undefined) return [];
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}
interface props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e: React.FormEvent) => void;
}

export default function App(): React.ReactElement {
  const [todo, setTodo] = useState<string>("");

  const [state, dispatch] = useReducer(TodoReducer, undefined, loadData);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state));
  }, [state]);

  return (
    <div className="bg-blue-500 h-[100vh] items-center flex flex-col">
      <h2 className="font-bold md:text-4xl text-3xl text-white text-center my-4 z-10 ">
        Taskself
      </h2>
      <InputField dispatch={dispatch} todo={todo} setTodo={setTodo} />
      <TodoList state={state} dispatch={dispatch} />
    </div>
  );
}
function InputField({
  dispatch,
  todo,
  setTodo,
}: {
  dispatch: React.ActionDispatch<[action: Action]>;
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
}) {
  const inputRef = useRef<HTMLFormElement>(null);

  function handleAdd(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!todo.trim()) {
      return alert("please input a task");
    }
    dispatch({ type: "add", payload: todo });
  }
  return (
    <form
      ref={inputRef}
      onSubmit={handleAdd}
      className="flex w-[90%] relative items-center"
    >
      <input
        className="bg-white w-[100%] rounded-[50px] px-[30px] py-[20px] text-[25px] border-none transition-[0.2s] outline-none inset-shadow-[0_0_5px]  focus:shadow-[0_0_10px_1000px_rgba(0,0,0,0.5)]  "
        type="text "
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Input a task"
      />
      <button
        className="absolute w-[50px] h-[50px] m-[12px] rounded-[50px] right-0 border-none text-[15px] bg-blue-700 text-white transition-[0.2s] shadow-[0_0_10px_black] font-semibold hover:bg-blue-500 active:scale-[0.8] active:shadow-[0_0_5px_black]"
        type="submit"
        onClick={() => handleAdd}
      >
        Go
      </button>
    </form>
  );
}
interface Props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}
function TodoList({
  state,
  dispatch,
}: {
  state: Todo[];
  dispatch: React.ActionDispatch<[action: Action]>;
}): React.JSX.Element {
  return (
    <div className=" md:flex w-[90%] flex-wrap justify-between mt-2 items-start  ">
      {state.map((todoI) => {
        return (
          <TodoCom
            key={todoI.id}
            dispatch={dispatch}
            todoI={todoI}
            state={state}
          />
        );
      })}
    </div>
  );
}

function TodoCom({
  dispatch,
  todoI,
}: {
  dispatch: React.ActionDispatch<[action: Action]>;
  todoI: Todo;
  state: Todo[];
}): React.JSX.Element {
  const editRef = useRef<HTMLInputElement>(null);
  const [edit, setEdit] = useState<boolean>(false);
  const [editTodo, setEditTodo] = useState<string>(todoI.task);

  useEffect(() => {
    editRef.current?.focus();
  }, [edit]);
  function handleEdit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editTodo.trim()) return [];
    dispatch({
      type: "edit",
      payload: { id: todoI.id, task: editTodo.trim() },
    });
    setEdit(false);
  }
  return (
    <div className="flex bg-neutral-300 rounded-[5px] md:w-[30%] p-[20] mt-[15px] hover:scale-[1.02] hover:shadow-[0_0_5px] transition-[0.2s] ">
      <form
        className="flex items-center justify-around w-[100%]"
        action=""
        onSubmit={handleEdit}
      >
        {edit && !todoI.done ? (
          <input
            ref={editRef}
            type="text"
            value={editTodo}
            className="bg-white w-[70%] flex-1 p-1 border-none text-[20px] outline-none"
            onChange={(e) => {
              setEditTodo(e.target.value);
            }}
          />
        ) : (
          <span
            className={
              !todoI.done
                ? "flex-1 p-1 border-none text-[20px]"
                : "flex-1 p-1 border-none text-[20px] line-through"
            }
          >
            {todoI.task}
          </span>
        )}

        <div className="flex gap-3">
          <span className="text-2xl cursor-pointer">
            <AiFillEdit
              onClick={() => {
                if (todoI.done) return [];
                setEdit(!edit);
                handleEdit;
              }}
            />
          </span>
          <span className="text-2xl cursor-pointer">
            <AiFillDelete
              onClick={() => dispatch({ type: "remove", payload: todoI.id })}
            />
          </span>
          <span className="text-2xl cursor-pointer">
            <MdDone
              onClick={() => {
                dispatch({ type: "done", payload: todoI.id });
              }}
            />
          </span>
        </div>
      </form>
    </div>
  );
}

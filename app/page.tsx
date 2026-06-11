"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { Todo } from "./module";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import { MdDone } from "react-icons/md";
interface props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e: React.FormEvent) => void;
}

export default function App(): React.ReactElement {
  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>(() => {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (todo.trim() === "") {
      alert("Type in a task");
      return;
    }
    if (todo) {
      setTodos([...todos, { id: Date.now(), task: todo.trim(), done: false }]);
      setTodo("");
    }
  }
  return (
    <div className="bg-blue-500 h-[100vh] items-center flex flex-col">
      <h2 className="font-bold md:text-4xl text-3xl text-white text-center my-4 z-10 ">
        Taskself
      </h2>
      <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  );
}
function InputField({ todo, setTodo, handleAdd }: props) {
  const inputRef = useRef<HTMLFormElement>(null);
  return (
    <form
      ref={inputRef}
      onSubmit={(e) => {
        handleAdd(e);
        inputRef.current?.blur();
      }}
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
        onClick={handleAdd}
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
function TodoList({ todos, setTodos }: Props): React.JSX.Element {
  return (
    <div className=" md:flex w-[90%] flex-wrap justify-between mt-2 items-start  ">
      {todos.map((todoI) => {
        return (
          <TodoCom
            key={todoI.id}
            todos={todos}
            setTodos={setTodos}
            todoI={todoI}
          />
        );
      })}
    </div>
  );
}
interface todoProps {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  todoI: Todo;
}
function TodoCom({ todos, setTodos, todoI }: todoProps): React.JSX.Element {
  const [edit, setEdit] = useState<boolean>(false);
  const [editTodo, setEditTodo] = useState<string>(todoI.task);
  function handleDelete(id: number) {
    setTodos(todos.filter((todoIT) => todoIT.id !== id));
  }
  function handleDone(id: number) {
    setTodos(
      todos.map((todoIT) =>
        todoIT.id === id ? { ...todoIT, done: !todoIT.done } : todoIT,
      ),
    );
  }
  const editRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    editRef.current?.focus();
  }, [edit]);

  return (
    <div className="flex bg-neutral-300 rounded-[5px] md:w-[30%] p-[20] mt-[15px] hover:scale-[1.02] hover:shadow-[0_0_5px] transition-[0.2s] ">
      <form
        className="flex items-center justify-around w-[100%]"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          setTodos(
            todos.map((todoIT) =>
              todoIT.id === todoI.id ? { ...todoIT, task: editTodo } : todoIT,
            ),
          );
          setEdit(false);
        }}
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
            <AiFillEdit onClick={() => setEdit(!edit)} />
          </span>
          <span className="text-2xl cursor-pointer">
            <AiFillDelete onClick={() => handleDelete(todoI.id)} />
          </span>
          <span className="text-2xl cursor-pointer">
            <MdDone onClick={() => handleDone(todoI.id)} />
          </span>
        </div>
      </form>
    </div>
  );
}

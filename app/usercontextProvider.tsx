import { useContext, createContext } from "react";

export interface User {
  name: string;
  age: number;
  status: boolean;
}
interface UserContextType {
  users: User[] | null;
  addNewUser: (user: User) => void;
  deleteUser: (id: number) => void;
  updateUser: (id: number) => void;
}

const initialContext = {
  users: null,
  addNewUser: () => null,
  deleteUser: () => null,
  updateUser: () => null,
};

const userContext = createContext<UserContextType>(initialContext);

interface Props {
  children: React.ReactNode;
}
export function UserProvider(props: Props) {
  return <>{props.children}</>;
}

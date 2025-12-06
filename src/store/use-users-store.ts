import { create } from "zustand";
import { persist } from "zustand/middleware";
import { USERS } from "../shared/data/users.data";
import { User } from "../shared/types/user.interface";

const initialState = {
  users: USERS,
};

type UsersState = typeof initialState & {
  register: (user: User) => void;
  resetUsers: () => void;
};

export const useUsersStore = create<UsersState>()(
  persist(
    (set) => ({
      ...initialState,
      register: (user) => set(({ users }) => ({ users: [...users, user] })),
      resetUsers: () => set(initialState),
    }),
    { name: "users-storage" }
  )
);

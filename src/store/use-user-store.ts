import { create } from "zustand";
import { User } from "../shared/types/user.interface";
import { persist } from "zustand/middleware";

const initialState = {
  id: "",
  email: "",
  login: "",
};

type UserState = typeof initialState & {
  setUser: (user: User) => void;
  resetUser: () => void;
  isHydrated: boolean;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,
      isHydrated: false,
      setUser: (user) =>
        set(() => ({
          id: user.id,
          email: user.email,
          login: user.login,
        })),
      resetUser: () => set(initialState),
    }),
    {
      name: "user-storage",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isHydrated = true;
        }
      },
    }
  )
);

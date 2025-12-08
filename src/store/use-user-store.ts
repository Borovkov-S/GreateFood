import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
  id: "",
  email: "",
  nickname: "",
};

type UserState = typeof initialState & {
  getUser: (email: string, password: string) => void;
  registrationUser: (email: string, password: string) => void;
  resetUser: () => void;
  updateUser: ({
    id,
    nickname,
    password,
  }: {
    id: string;
    nickname?: string;
    password?: string;
  }) => void;
  isHydrated: boolean;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,
      isHydrated: false,
      getUser: async (email, password) => {
        try {
          const response = await fetch(`/api/auth/login`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const userData = await response.json();

          if (userData.success) {
            const user = userData.data;
            set(() => ({
              id: user.id,
              email: user.email,
              nickname: user.nickname,
            }));
          }
        } catch (e) {
          if (e instanceof Error) {
            throw new Error(`Login failed ${e.message}`);
          }
        }
      },
      registrationUser: async (email, password) => {
        try {
          const response = await fetch("/api/auth/registration", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });

          const userData = await response.json();

          if (userData.success) {
            const user = userData.data;
            set(() => ({
              id: user.id,
              email: user.email,
            }));
          }
        } catch (e) {
          if (e instanceof Error) {
            throw new Error(`Registration failed ${e.message}`);
          }
        }
      },
      updateUser: async ({ id, nickname, password }) => {
        try {
          const response = await fetch("/api/auth/update", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, nickname, password }),
          });
          const updatedUserData = await response.json();

          set({
            ...updatedUserData.data,
          });
        } catch (e) {}
      },
      resetUser: () => {
        set(initialState);
      },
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

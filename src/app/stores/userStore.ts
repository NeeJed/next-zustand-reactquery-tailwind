import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const dynamic = "force-dynamic";

export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface IUserStoreState {
  users: IUser[];
  loading: boolean;
  fetchUsers: () => Promise<void>;
}

const useUsersStore = create<IUserStoreState>()(
  devtools(
    persist(
      (set) => ({
        users: [],
        loading: false,
        fetchUsers: async () => {
          set({ loading: true });
          try {
            const response = await fetch("/api/users?_limit=10");
            const users = await response.json();
            console.log("users: ", users);
            set({ users });
          } catch (error) {
            console.error(error);
            set({ loading: false });
          } finally {
            set({ loading: false });
          }
        },
      }),
      { name: "users-storage" },
    ),
  ),
);

export const useUsers = () => useUsersStore((state) => state.users);
export const useFetchUsers = () => useUsersStore((state) => state.fetchUsers);
export const useUsersLoading = () => useUsersStore((state) => state.loading);

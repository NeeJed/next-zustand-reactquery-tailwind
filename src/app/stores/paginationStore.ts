import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IPaginationStoreState {
  currentPage: number;
  limit: number;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  reset: () => void;
}

const usePaginationStore = create<IPaginationStoreState>()(
  persist(
    (set) => ({
      currentPage: 1,
      limit: 3,
      setPage: (page) => set({ currentPage: page }),
      setLimit: (limit) => set({ limit }),
      reset: () => set({ currentPage: 1 }),
    }),
    {
      name: "pagination-storage",
    }
  )
);

export default usePaginationStore;

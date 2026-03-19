import { useQuery } from "@tanstack/react-query";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const dynamic = "force-dynamic";

export interface ITask {
  userId: number;
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  priority: "high" | "medium" | "low";
  createdAt: string;
  updatedAt: string;
}

export interface ITasksData {
  tasks: ITask[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface ITasksStoreState {
  tasksData: ITasksData;
  loading: boolean;
  fetchTasks: (
    limit?: number,
    page?: string,
  ) => Promise<ITasksData | undefined>;
  optimisticAddTask: (task: Omit<ITask, "id">) => void;
}

const useTasksStore = create<ITasksStoreState>()(
  devtools(
    persist(
      (set) => ({
        tasksData: {
          tasks: [],
          total: 0,
          page: 1,
          limit: 0,
          totalPages: 1,
        },
        loading: false,
        fetchTasks: async (limit, page) => {
          set({ loading: true });
          try {
            // const { data: tasks, isLoading } = useQuery({
            //   queryKey: ["tasks"],
            //   queryFn: () =>
            //     fetch(
            //       `/api/todos?${limit ? `limit=${limit}` : ""}${
            //         offset ? `offset=${offset}` : ""
            //       }`
            //     ).then((res) => res.json()),
            // });
            const tasks: ITasksData = await fetch(
              `/api/todos?${limit ? `limit=${limit}` : ""}&${
                page ? `page=${page}` : ""
              }`,
            ).then((res) => res.json());
            console.log("tasks: ", tasks);
            set({ tasksData: tasks });
            return tasks;
          } catch (error) {
            console.error(error);
            set({ loading: false });
          } finally {
            set({ loading: false });
          }
        },
        optimisticAddTask(task) {},
      }),
      { name: "tasks-storage" },
    ),
  ),
);

export const useTasks = () => useTasksStore((state) => state.tasksData);
export const useFetchTasks = () => useTasksStore((state) => state.fetchTasks);
export const useTasksLoading = () => useTasksStore((state) => state.loading);

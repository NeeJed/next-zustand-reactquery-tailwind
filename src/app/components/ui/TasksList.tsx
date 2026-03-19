import { ITask } from "@/app/stores/tasksStore";
import React, { memo, useEffect, useState } from "react";
import { List, RowComponentProps, useDynamicRowHeight } from "react-window";

export interface ITasksListProps {
  tasks: ITask[];
}

const TasksList = memo(({ tasks }: ITasksListProps) => {
  const [listHeight, setListHeight] = useState(600);

  useEffect(() => {
    const updateHeight = () => {
      const headerHeight = 48;
      const elemsUpper = 40 + 36 + 16 + 18 + 12 + 24 + 24 + 8 + 130;
      const availableHeight = window.innerHeight - headerHeight - elemsUpper;
      setListHeight(Math.max(availableHeight, 300));
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  function Task({ index, tasks, style }: RowComponentProps<ITasksListProps>) {
    const task = tasks[index];
    return (
      <div
        style={{ ...style, paddingBottom: index < tasks.length - 1 ? 16 : 0 }}
        className="group relative bg-linear-to-r from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-300 overflow-hidden hover:cursor-pointer mb-4 last:mb-0 w-full"
      >
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-linear-to-b from-blue-400 to-indigo-500 group-hover:from-emerald-400 group-hover:to-teal-500 transition-all duration-500"></div>

        <div className="flex items-start justify-between mb-4 pr-2 relative z-10 p-5">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 leading-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {task.title}
          </h3>

          <div className="flex items-center gap-2 ml-4 shrink-0">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={task.completed}
                className="w-6 h-6 bg-white border-2 border-slate-300 rounded-lg appearance-none cursor-pointer 
                      checked:bg-linear-to-r checked:from-emerald-500 checked:to-teal-500 
                      checked:border-emerald-400 checked:shadow-sm checked:shadow-emerald-200 
                      hover:border-emerald-400 focus:ring-2 focus:ring-emerald-200 focus:ring-offset-2
                      transition-all duration-200"
              />
              <span className="sr-only">Завершено</span>
            </label>

            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                task.priority === "high"
                  ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                  : task.priority === "medium"
                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                  : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
              }`}
            >
              {task.priority === "high"
                ? "Высокий"
                : task.priority === "medium"
                ? "Средний"
                : "Низкий"}
            </span>
          </div>
        </div>

        {task.description && (
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3 pr-2">
            {task.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex flex-wrap gap-1.5">
            {task.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-slate-100/70 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-400 rounded-lg backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-500 font-medium flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            {new Date(task.updatedAt).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "short",
            })}
          </div>
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    );
  }

  const rowHeight = useDynamicRowHeight({
    defaultRowHeight: 212,
  });

  return (
    <section className="mt-6 border rounded-3xl w-full p-4 pr-2 border-blue-500/35">
      <List
        rowProps={{ tasks }}
        rowComponent={Task}
        defaultHeight={600}
        // rowHeight={212.75}
        rowHeight={rowHeight}
        rowCount={tasks.length}
        overscanCount={tasks.length}
        className={`flex flex-col w-full gap-3`}
        style={{ height: listHeight }}
      ></List>
    </section>
  );
});

export default TasksList;

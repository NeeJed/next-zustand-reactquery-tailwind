"use client";
export const dynamic = "force-dynamic";

import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useFetchTasks, useTasks, useTasksLoading } from "../stores/tasksStore";
import PageTitle from "../components/ui/PageTitle";
import Loader from "../components/ui/Loader";
import Pagination from "../components/Pagination";
import usePaginationStore from "../stores/paginationStore";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import TasksList from "../components/ui/TasksList";

const Title = memo(() => {
  return <PageTitle title="Задачи" />;
});

const Tasks = memo(() => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const fetchTasks = useFetchTasks();
  const tasksLoading = useTasksLoading();

  const { limit, setLimit, setPage } = usePaginationStore();
  const currentPage = parseInt(searchParams.get("page") || "1");

  useEffect(() => {
    const pageFromUrl = parseInt(searchParams.get("page") || "1");
    console.log("Page from URL:", pageFromUrl);
    setPage(pageFromUrl);
  }, [searchParams, setPage]);

  const handlePageChange = useCallback((page: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", page.toString());
    router.push(`?${newParams.toString()}`);
    console.log("Pushing to URL:", `?${newParams.toString()}`);
  }, []);

  const handleLimitChange = useCallback(
    (limit: number) => {
      setLimit(limit);
      handlePageChange(1);
    },
    [setLimit, handlePageChange],
  );

  const { data: tasksData, isLoading } = useQuery({
    queryKey: ["tasks", limit, currentPage],
    queryFn: async () => {
      const result = await fetchTasks(limit, currentPage.toString());
      console.log("Fetched data:", result);
      return result;
    },
  });
  console.log(tasksData);

  if (tasksLoading) {
    return (
      <>
        <Title />
        <Loader size="lg" />
      </>
    );
  }
  const { tasks, total, totalPages } = tasksData || {};
  if (!Array.isArray(tasks) || tasks.length === 0) {
    return (
      <>
        <Title />
        <div>Нет задач.</div>
      </>
    );
  }

  return (
    <>
      <Title />
      <aside className="flex flex-col items-start gap-3 mt-4">
        <select
          value={limit}
          onChange={(e) => handleLimitChange(Number(e.target.value))}
        >
          <option value="0">Все</option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
        {totalPages && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
      </aside>
      <section className="mt-3">
        <div>Найдено задач: {total}</div>
      </section>
      <TasksList tasks={tasks} />
    </>
  );
});

export default Tasks;

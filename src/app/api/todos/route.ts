import { ITask } from "@/app/stores/tasksStore";
import { NextRequest, NextResponse } from "next/server";

// const NEXT_PUBLIC_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// export async function GET(request: NextRequest) {
//   const { searchParams } = new URL(request.url);
//   const queryString = searchParams.toString();
//   const url = `${NEXT_PUBLIC_API_BASE_URL}/todos${
//     queryString ? `?${queryString}` : ""
//   }`;

//   const response = await fetch(url);
//   const todos = await response.json();
//   return NextResponse.json(todos);
// }

// export async function POST(request: NextRequest) {
//   const body = await request.json();
//   const response = await fetch(`${NEXT_PUBLIC_API_BASE_URL}/todos`, {
//     method: "POST",
//     body: JSON.stringify(body),
//     headers: {
//       "Content-Type": "application/json",
//     },
//   });
//   return NextResponse.json(await response.json());
// }

let tasks: ITask[] = [
  {
    userId: 1,
    id: 1,
    title: "Изучить Zustand",
    description:
      "Освоить управление состоянием с Zustand для проекта TaskFlow.",
    completed: false,
    tags: ["zustand", "state-management"],
    priority: "high",
    createdAt: "2023-10-01T10:00:00Z",
    updatedAt: "2023-10-01T10:00:00Z",
  },
  {
    userId: 1,
    id: 2,
    title: "Настроить Tailwind",
    description: "Добавить Tailwind CSS и настроить тему для приложения.",
    completed: true,
    tags: ["tailwind", "styling"],
    priority: "medium",
    createdAt: "2023-10-02T11:00:00Z",
    updatedAt: "2023-10-02T12:00:00Z",
  },
  {
    userId: 2,
    id: 3,
    title: "Интегрировать TanStack Query",
    description: "Подключить TanStack Query для кэширования API-запросов.",
    completed: false,
    tags: ["tanstack-query", "api"],
    priority: "high",
    createdAt: "2023-10-03T09:00:00Z",
    updatedAt: "2023-10-03T09:00:00Z",
  },
  {
    userId: 2,
    id: 4,
    title: "Создать компонент Loader",
    description: "Реализовать крутилку для загрузки данных.",
    completed: true,
    tags: ["ui", "loader"],
    priority: "low",
    createdAt: "2023-10-04T14:00:00Z",
    updatedAt: "2023-10-04T15:00:00Z",
  },
  {
    userId: 1,
    id: 5,
    title: "Тестировать приложение",
    description: "Провести тестирование функциональности и UI.",
    completed: false,
    tags: ["testing", "qa"],
    priority: "medium",
    createdAt: "2023-10-05T16:00:00Z",
    updatedAt: "2023-10-05T16:00:00Z",
  },
  {
    userId: 3,
    id: 6,
    title: "Добавить аутентификацию",
    description: "Реализовать вход/выход пользователей с JWT.",
    completed: false,
    tags: ["auth", "security"],
    priority: "high",
    createdAt: "2023-10-06T08:00:00Z",
    updatedAt: "2023-10-06T08:00:00Z",
  },
  {
    userId: 1,
    id: 7,
    title: "Настроить пагинацию",
    description:
      "Реализовать пагинацию для списка задач с Zustand и TanStack Query.",
    completed: true,
    tags: ["pagination", "zustand"],
    priority: "medium",
    createdAt: "2023-10-07T10:00:00Z",
    updatedAt: "2023-10-07T11:00:00Z",
  },
  {
    userId: 2,
    id: 8,
    title: "Добавить виртуализацию списка",
    description:
      "Интегрировать react-window для оптимизации рендеринга большого списка.",
    completed: false,
    tags: ["virtualization", "performance"],
    priority: "high",
    createdAt: "2023-10-08T09:00:00Z",
    updatedAt: "2023-10-08T09:00:00Z",
  },
  {
    userId: 3,
    id: 9,
    title: "Оптимизировать API запросы",
    description: "Добавить кэширование и обработку ошибок в TanStack Query.",
    completed: true,
    tags: ["api", "optimization"],
    priority: "low",
    createdAt: "2023-10-09T14:00:00Z",
    updatedAt: "2023-10-09T15:00:00Z",
  },
  {
    userId: 1,
    id: 10,
    title: "Создать компонент формы задач",
    description: "Разработать форму для добавления новых задач с валидацией.",
    completed: false,
    tags: ["ui", "forms"],
    priority: "medium",
    createdAt: "2023-10-10T16:00:00Z",
    updatedAt: "2023-10-10T16:00:00Z",
  },
  // Продолжаем до 100... (здесь я сократил для краткости, но в реальном коде добавьте все)
  // Для полного списка используйте генерацию ниже
];

// Генерация оставшихся задач (id 11-100)
const themes = [
  {
    title: "Обновить зависимости",
    desc: "Проверить и обновить все npm пакеты.",
    tags: ["dependencies", "maintenance"],
  },
  {
    title: "Добавить TypeScript типы",
    desc: "Улучшить типизацию компонентов.",
    tags: ["typescript", "types"],
  },
  {
    title: "Реализовать фильтры задач",
    desc: "Добавить фильтры по статусу и приоритету.",
    tags: ["filters", "ui"],
  },
  {
    title: "Настроить CI/CD",
    desc: "Интегрировать автоматическое тестирование и деплой.",
    tags: ["ci-cd", "deployment"],
  },
  {
    title: "Добавить анимации",
    desc: "Улучшить UX с плавными переходами.",
    tags: ["animations", "ux"],
  },
  // Добавьте больше тем по аналогии
];

for (let i = 11; i <= 100; i++) {
  const theme = themes[(i - 11) % themes.length];
  const userId = ((i - 1) % 3) + 1;
  const completed = Math.random() > 0.5;
  const priority = ["high", "medium", "low"][Math.floor(Math.random() * 3)] as
    | "high"
    | "medium"
    | "low";
  const date = new Date(2023, 9, 6 + i).toISOString(); // Последовательные даты

  tasks.push({
    userId,
    id: i,
    title: `${theme.title} ${i}`,
    description: theme.desc,
    completed,
    tags: theme.tags,
    priority,
    createdAt: date,
    updatedAt: date,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  let filteredTasks = [...tasks];

  const userId = searchParams.get("userId");
  const completed = searchParams.get("completed");
  const priority = searchParams.get("priority");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "100");

  if (userId) {
    filteredTasks = filteredTasks.filter(
      (task) => task.userId === parseInt(userId),
    );
  }
  if (completed !== null) {
    filteredTasks = filteredTasks.filter(
      (task) => task.completed === (completed === "true"),
    );
  }
  if (priority) {
    filteredTasks = filteredTasks.filter((task) => task.priority === priority);
  }

  const total = filteredTasks.length;
  const offset = (page - 1) * limit;
  console.log(page, limit, offset);
  const paginatedTasks = filteredTasks.slice(offset, offset + limit);

  return NextResponse.json({
    tasks: paginatedTasks,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newTask: ITask = {
    ...body,
    id: tasks.length + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return NextResponse.json(newTask, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const body = await request.json();
  const index = tasks.findIndex((task) => task.id === parseInt(id));
  if (index === -1)
    return NextResponse.json({ error: "Task not found" }, { status: 404 });

  tasks[index] = {
    ...tasks[index],
    ...body,
    updatedAt: new Date().toISOString(),
  };
  return NextResponse.json(tasks[index]);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const index = tasks.findIndex((task) => task.id === parseInt(id));
  if (index === -1)
    return NextResponse.json({ error: "Task not found" }, { status: 404 });

  const deletedTask = tasks.splice(index, 1)[0];
  return NextResponse.json(deletedTask);
}

"use client";

const Home = () => {
  return (
    <>
      <h1 className="text-3xl font-light text-blue-600 dark:text-yellow-100">
        Главная
      </h1>
      <code>
        Пример кода
        <pre>
          {`
          export async function GET(request: NextRequest) {
            const { searchParams } = new URL(request.url);
            const queryString = searchParams.toString();
          
            const response = await fetch(url);
            const users = await response.json();
            return NextResponse.json(users);
          }
          
          export async function POST(request: NextRequest) {
            const body = await request.json();
          }
          `}
        </pre>
      </code>
    </>
  );
};

export default Home;

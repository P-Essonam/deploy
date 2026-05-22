import { createFileRoute } from '@tanstack/react-router'
import { getServerGreeting } from '#/server/env'

export const Route = createFileRoute('/')({
  loader: async () => {
    const serverGreeting = await getServerGreeting()
    return { serverGreeting }
  },
  component: Home,
})

function Home() {
  const { serverGreeting } = Route.useLoaderData()
  const clientAppName = import.meta.env.VITE_APP_NAME

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
      <dl className="mt-6 space-y-2 text-lg">
        <div>
          <dt className="font-semibold">Client env (VITE_APP_NAME)</dt>
          <dd>{clientAppName}</dd>
        </div>
        <div>
          <dt className="font-semibold">Server env (SERVER_GREETING)</dt>
          <dd>{serverGreeting}</dd>
        </div>
      </dl>
    </div>
  )
}

import { createServerFn } from '@tanstack/react-start'

export const getServerGreeting = createServerFn().handler(async () => {
  return process.env.SERVER_GREETING ?? 'Server greeting not configured'
})

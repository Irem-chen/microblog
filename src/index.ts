import { serve } from '@hono/node-server'
import { createApp } from './app'
import { createStore } from './store'

const app = createApp(createStore())

serve(
  {
    fetch: app.fetch,
    port: 3001,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`)
  }
)

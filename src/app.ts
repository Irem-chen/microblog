import { Hono } from 'hono'
import { Post } from './types'

export function createApp(store: {
  addPost(content: string): Post
  getPosts(): Post[]
  deletePost(id: string): boolean
}) {
  const app = new Hono()

  app.get('/api/posts', (c) => {
    return c.json(store.getPosts())
  })

  app.post('/api/posts', async (c) => {
    const { content } = await c.req.json<{ content?: string }>()
    if (!content || content.trim() === '') {
      return c.json({ error: 'content is required' }, 400)
    }
    const post = store.addPost(content)
    return c.json(post, 201)
  })

  app.delete('/api/posts/:id', (c) => {
    const id = c.req.param('id')
    const deleted = store.deletePost(id)
    if (!deleted) {
      return c.json({ error: 'post not found' }, 404)
    }
    return c.json({ success: true })
  })

  return app
}

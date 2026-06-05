import { describe, it, expect, beforeEach } from 'vitest'
import { createApp } from '../app'
import { createStore } from '../store'

describe('Hono API', () => {
  let app: ReturnType<typeof createApp>

  beforeEach(() => {
    app = createApp(createStore())
  })

  it('GET /api/posts 初始返回 200 + []', async () => {
    const res = await app.request('/api/posts')
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body).toEqual([])
  })

  it('POST /api/posts 发送 { content: "hello" } 返回 201 + 新 Post', async () => {
    const res = await app.request('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: 'hello' }),
    })
    expect(res.status).toBe(201)
    const body = await res.json()
    expect(body).toHaveProperty('id')
    expect(body).toHaveProperty('content', 'hello')
    expect(body).toHaveProperty('username')
    expect(body).toHaveProperty('createdAt')
  })

  it('POST /api/posts 发送 { content: "" } 返回 400', async () => {
    const res = await app.request('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: '' }),
    })
    expect(res.status).toBe(400)
  })

  it('DELETE /api/posts/:id 删除已存在 post 返回 200', async () => {
    const createRes = await app.request('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: 'to delete' }),
    })
    const post = await createRes.json()

    const deleteRes = await app.request(`/api/posts/${post.id}`, {
      method: 'DELETE',
    })
    expect(deleteRes.status).toBe(200)

    const getRes = await app.request('/api/posts')
    const posts = await getRes.json()
    expect(posts).toEqual([])
  })

  it('DELETE /api/posts/:id 删除不存在 post 返回 404', async () => {
    const res = await app.request('/api/posts/non-existent-id', {
      method: 'DELETE',
    })
    expect(res.status).toBe(404)
  })
})

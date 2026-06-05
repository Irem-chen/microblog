import type { Post } from '../types'

const BASE_URL = '/api'

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts`)
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function createPost(content: string): Promise<Post> {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  })
  if (!res.ok) throw new Error('Failed to create post')
  return res.json()
}

export async function deletePost(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete post')
}

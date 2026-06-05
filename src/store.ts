import { Post } from './types'

function generateId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return Math.random().toString(36).slice(2)
  }
}

export function createStore() {
  const posts: Post[] = []

  return {
    addPost(content: string): Post {
      const post: Post = {
        id: generateId(),
        content,
        username: 'anonymous',
        createdAt: Date.now(),
      }
      posts.push(post)
      return post
    },

    getPosts(): Post[] {
      return [...posts].sort((a, b) => b.createdAt - a.createdAt)
    },

    deletePost(id: string): boolean {
      const index = posts.findIndex((p) => p.id === id)
      if (index === -1) return false
      posts.splice(index, 1)
      return true
    },
  }
}

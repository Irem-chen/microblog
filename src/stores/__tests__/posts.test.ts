import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePostsStore } from '../posts'
import { fetchPosts, createPost, deletePost } from '../../services/api'

vi.mock('../../services/api', () => ({
  fetchPosts: vi.fn(),
  createPost: vi.fn(),
  deletePost: vi.fn(),
}))

function mockPost(overrides?: Partial<import('../../types').Post>) {
  return {
    id: '1',
    content: 'test',
    username: '用户',
    createdAt: Date.now(),
    ...overrides,
  }
}

describe('postsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('should start with an empty array', () => {
    const store = usePostsStore()
    expect(store.posts).toEqual([])
  })

  it('should load posts from API', async () => {
    const posts = [mockPost({ id: '1' }), mockPost({ id: '2' })]
    vi.mocked(fetchPosts).mockResolvedValue(posts)
    const store = usePostsStore()
    await store.loadPosts()
    expect(store.posts).toHaveLength(2)
  })

  it('should add a post via API', async () => {
    const newPost = mockPost({ content: 'hello world' })
    vi.mocked(createPost).mockResolvedValue(newPost)
    const store = usePostsStore()
    await store.addPost('hello world')
    expect(store.posts).toHaveLength(1)
    expect(store.posts[0].content).toBe('hello world')
  })

  it('should delete a post via API', async () => {
    vi.mocked(deletePost).mockResolvedValue(undefined)
    vi.mocked(createPost).mockResolvedValue(mockPost({ id: '1' }))
    const store = usePostsStore()
    await store.addPost('setup')
    await store.deletePost('1')
    expect(store.posts).toHaveLength(0)
  })
})

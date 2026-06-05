import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePostsStore } from '../posts'

describe('postsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  describe('posts', () => {
    it('should start with an empty array', () => {
      const store = usePostsStore()
      expect(store.posts).toEqual([])
    })

    it('should return posts sorted by createdAt descending', () => {
      const store = usePostsStore()
      store.addPost('first')
      const now = Date.now()
      vi.spyOn(Date, 'now').mockReturnValue(now + 1000)
      store.addPost('second')
      vi.restoreAllMocks()
      expect(store.posts).toHaveLength(2)
      expect(store.posts[0].content).toBe('second')
      expect(store.posts[1].content).toBe('first')
    })
  })

  describe('addPost', () => {
    it('should add a new post with given content', () => {
      const store = usePostsStore()
      store.addPost('hello world')
      expect(store.posts).toHaveLength(1)
      expect(store.posts[0].content).toBe('hello world')
    })

    it('should generate a unique id for each post', () => {
      const store = usePostsStore()
      store.addPost('a')
      store.addPost('b')
      expect(store.posts[0].id).not.toBe(store.posts[1].id)
    })

    it('should set username and createdAt', () => {
      const store = usePostsStore()
      store.addPost('test')
      const post = store.posts[0]
      expect(post.username).toBe('用户')
      expect(post.createdAt).toBeGreaterThan(0)
    })

    it('should persist to localStorage', () => {
      const store = usePostsStore()
      store.addPost('persisted')
      const raw = localStorage.getItem('microblog_posts')
      expect(raw).toContain('persisted')
    })
  })

  describe('deletePost', () => {
    it('should remove a post by id', () => {
      const store = usePostsStore()
      store.addPost('to delete')
      const id = store.posts[0].id
      store.deletePost(id)
      expect(store.posts).toHaveLength(0)
    })

    it('should do nothing when id does not exist', () => {
      const store = usePostsStore()
      store.addPost('keep')
      store.deletePost('non-existent')
      expect(store.posts).toHaveLength(1)
    })
  })
})

import { describe, it, expect, beforeEach } from 'vitest'
import { loadPosts, savePosts, STORAGE_KEY } from '../storage'
import type { Post } from '../../types'

function createMockPost(overrides?: Partial<Post>): Post {
  return {
    id: '1',
    content: 'test',
    username: '用户',
    createdAt: Date.now(),
    ...overrides,
  }
}

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('savePosts', () => {
    it('should store posts as JSON string in localStorage', () => {
      const posts = [createMockPost({ id: '1', content: 'hello' })]
      savePosts(posts)
      const stored = localStorage.getItem(STORAGE_KEY)
      expect(stored).toBe(JSON.stringify(posts))
    })

    it('should overwrite existing data', () => {
      savePosts([createMockPost({ id: '1' })])
      savePosts([createMockPost({ id: '2' })])
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)!)
      expect(stored).toHaveLength(1)
      expect(stored[0].id).toBe('2')
    })
  })

  describe('loadPosts', () => {
    it('should return an empty array when no data in localStorage', () => {
      const posts = loadPosts()
      expect(posts).toEqual([])
    })

    it('should return parsed posts from localStorage', () => {
      const posts = [createMockPost({ id: '1', content: 'hello' })]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
      const result = loadPosts()
      expect(result).toEqual(posts)
    })

    it('should return empty array when stored data is invalid JSON', () => {
      localStorage.setItem(STORAGE_KEY, 'invalid-json')
      const result = loadPosts()
      expect(result).toEqual([])
    })

    it('should return empty array when stored data is not an array', () => {
      localStorage.setItem(STORAGE_KEY, '"string"')
      const result = loadPosts()
      expect(result).toEqual([])
    })
  })
})

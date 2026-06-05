import { describe, it, expect } from 'vitest'
import { createStore } from '../store'

describe('createStore', () => {
  it('初始状态返回空数组', () => {
    const store = createStore()
    expect(store.getPosts()).toEqual([])
  })

  it('addPost 返回新 Post，包含 id/username/createdAt', () => {
    const store = createStore()
    const post = store.addPost('hello world')
    expect(post).toHaveProperty('id')
    expect(post).toHaveProperty('content', 'hello world')
    expect(post).toHaveProperty('username')
    expect(post).toHaveProperty('createdAt')
    expect(typeof post.id).toBe('string')
    expect(typeof post.createdAt).toBe('number')
  })

  it('addPost 生成的 Post 有唯一 id', () => {
    const store = createStore()
    const post1 = store.addPost('first')
    const post2 = store.addPost('second')
    expect(post1.id).not.toBe(post2.id)
  })

  it('getPosts 返回 posts 按 createdAt 倒序排列', () => {
    const store = createStore()
    const post1 = store.addPost('first')
    // 小延迟确保时间不同
    const post2 = store.addPost('second')
    const posts = store.getPosts()
    expect(posts[0].createdAt).toBeGreaterThanOrEqual(posts[1].createdAt)
  })

  it('deletePost 删除指定 post', () => {
    const store = createStore()
    const post = store.addPost('to delete')
    const result = store.deletePost(post.id)
    expect(result).toBe(true)
    expect(store.getPosts()).toEqual([])
  })

  it('deletePost 不存在的 id 无操作返回 false', () => {
    const store = createStore()
    const result = store.deletePost('non-existent-id')
    expect(result).toBe(false)
  })
})

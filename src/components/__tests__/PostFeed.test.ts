import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostFeed from '../PostFeed.vue'
import type { Post } from '../../types'

function createPost(id: string): Post {
  return { id, content: `内容 ${id}`, username: '用户', createdAt: Date.now() }
}

describe('PostFeed', () => {
  it('should show empty message when no posts', () => {
    const wrapper = mount(PostFeed, { props: { posts: [] } })
    expect(wrapper.text()).toContain('还没有任何微博')
  })

  it('should render all posts', () => {
    const posts = [createPost('1'), createPost('2')]
    const wrapper = mount(PostFeed, { props: { posts } })
    const items = wrapper.findAllComponents({ name: 'PostItem' })
    expect(items).toHaveLength(2)
  })

  it('should emit delete when a post is deleted', async () => {
    const posts = [createPost('1')]
    const wrapper = mount(PostFeed, { props: { posts } })
    const item = wrapper.findComponent({ name: 'PostItem' })
    item.vm.$emit('delete', '1')
    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')![0]).toEqual(['1'])
  })
})

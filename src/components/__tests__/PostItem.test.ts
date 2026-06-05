import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostItem from '../PostItem.vue'
import type { Post } from '../../types'

function createPost(overrides?: Partial<Post>): Post {
  return {
    id: '1',
    content: '测试内容',
    username: '用户',
    createdAt: Date.now(),
    ...overrides,
  }
}

describe('PostItem', () => {
  it('should render the post content', () => {
    const post = createPost({ content: 'hello world' })
    const wrapper = mount(PostItem, { props: { post } })
    expect(wrapper.text()).toContain('hello world')
  })

  it('should render the username', () => {
    const post = createPost({ username: '测试用户' })
    const wrapper = mount(PostItem, { props: { post } })
    expect(wrapper.text()).toContain('测试用户')
  })

  it('should emit delete event when delete button clicked', () => {
    const post = createPost({ id: '42' })
    const wrapper = mount(PostItem, { props: { post } })
    wrapper.find('button').trigger('click')
    expect(wrapper.emitted('delete')).toBeTruthy()
    expect(wrapper.emitted('delete')![0]).toEqual(['42'])
  })

  it('should show relative time', () => {
    const post = createPost({ createdAt: Date.now() })
    const wrapper = mount(PostItem, { props: { post } })
    expect(wrapper.text()).toContain('刚刚')
  })
})

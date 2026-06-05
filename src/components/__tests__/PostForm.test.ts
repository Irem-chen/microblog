import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostForm from '../PostForm.vue'

describe('PostForm', () => {
  it('should render textarea and submit button', () => {
    const wrapper = mount(PostForm)
    expect(wrapper.find('textarea').exists()).toBe(true)
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('should disable submit button when textarea is empty', () => {
    const wrapper = mount(PostForm)
    const btn = wrapper.find('button').element as HTMLButtonElement
    expect(btn.disabled).toBe(true)
  })

  it('should enable submit button when textarea has text', async () => {
    const wrapper = mount(PostForm)
    const textarea = wrapper.find('textarea')
    await textarea.setValue('hello')
    const btn = wrapper.find('button').element as HTMLButtonElement
    expect(btn.disabled).toBe(false)
  })

  it('should emit submit event with text content on form submission', async () => {
    const wrapper = mount(PostForm)
    const textarea = wrapper.find('textarea')
    await textarea.setValue('test post')
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('submit')).toBeTruthy()
    expect(wrapper.emitted('submit')![0]).toEqual(['test post'])
  })

  it('should clear textarea after submission', async () => {
    const wrapper = mount(PostForm)
    const textarea = wrapper.find('textarea')
    await textarea.setValue('test post')
    await wrapper.find('button').trigger('click')
    expect((textarea.element as HTMLTextAreaElement).value).toBe('')
  })

  it('should show character count', async () => {
    const wrapper = mount(PostForm)
    const textarea = wrapper.find('textarea')
    await textarea.setValue('hello')
    expect(wrapper.text()).toContain('5/280')
  })
})

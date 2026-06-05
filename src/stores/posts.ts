import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loadPosts, savePosts } from '../utils/storage'
import type { Post } from '../types'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref<Post[]>(loadPosts())

  const sortedPosts = computed(() =>
    [...posts.value].sort((a, b) => b.createdAt - a.createdAt)
  )

  function addPost(content: string) {
    const post: Post = {
      id: crypto.randomUUID(),
      content,
      username: '用户',
      createdAt: Date.now(),
    }
    posts.value.push(post)
    savePosts(posts.value)
  }

  function deletePost(id: string) {
    posts.value = posts.value.filter((p) => p.id !== id)
    savePosts(posts.value)
  }

  return { posts: sortedPosts, addPost, deletePost }
})

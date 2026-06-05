import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchPosts, createPost, deletePost as apiDeletePost } from '../services/api'
import type { Post } from '../types'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref<Post[]>([])
  const loading = ref(false)

  const sortedPosts = computed(() =>
    [...posts.value].sort((a, b) => b.createdAt - a.createdAt)
  )

  async function loadPosts() {
    loading.value = true
    try {
      posts.value = await fetchPosts()
    } finally {
      loading.value = false
    }
  }

  async function addPost(content: string) {
    const post = await createPost(content)
    posts.value.push(post)
  }

  async function deletePostById(id: string) {
    await apiDeletePost(id)
    posts.value = posts.value.filter((p) => p.id !== id)
  }

  return { posts: sortedPosts, loading, loadPosts, addPost, deletePost: deletePostById }
})

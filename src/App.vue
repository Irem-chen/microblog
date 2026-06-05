<script setup lang="ts">
import PostForm from './components/PostForm.vue'
import PostFeed from './components/PostFeed.vue'
import { usePostsStore } from './stores/posts'

const store = usePostsStore()

function handleSubmit(content: string) {
  store.addPost(content)
}

function handleDelete(id: string) {
  store.deletePost(id)
}
</script>

<template>
  <header>微博</header>
  <div class="container">
    <PostForm @submit="handleSubmit" />
    <PostFeed :posts="store.posts" @delete="handleDelete" />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f5f5f5;
  color: #333;
}
header {
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 0;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  position: sticky;
  top: 0;
  z-index: 10;
}
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 0 16px;
}
</style>

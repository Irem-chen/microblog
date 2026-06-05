<script setup lang="ts">
import type { Post } from '../types'
import PostItem from './PostItem.vue'

defineProps<{ posts: Post[] }>()
const emit = defineEmits<{ delete: [id: string] }>()
</script>

<template>
  <div class="feed">
    <div v-if="posts.length === 0" class="empty-state">
      <p>还没有任何微博，快来发布第一条吧！</p>
    </div>
    <PostItem
      v-for="post in posts"
      :key="post.id"
      :post="post"
      @delete="emit('delete', $event)"
    />
  </div>
</template>

<style scoped>
.feed {
  margin-top: 8px;
}
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 14px;
}
</style>

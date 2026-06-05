<script setup lang="ts">
import type { Post } from '../types'

defineProps<{ post: Post }>()
const emit = defineEmits<{ delete: [id: string] }>()

function formatTime(ts: number): string {
  const d = new Date(ts)
  const now = Date.now()
  const diff = Math.floor((now - ts) / 1000)
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const h = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  if (y === new Date(now).getFullYear()) return `${m}-${day} ${h}:${min}`
  return `${y}-${m}-${day} ${h}:${min}`
}
</script>

<template>
  <div class="post">
    <div class="post-header">
      <div class="avatar">{{ post.username[0] }}</div>
      <span class="post-user">{{ post.username }}</span>
      <span class="post-time">{{ formatTime(post.createdAt) }}</span>
    </div>
    <div class="post-content">{{ post.content }}</div>
    <div class="post-actions-bar">
      <button class="btn-delete" @click="emit('delete', post.id)">删除</button>
    </div>
  </div>
</template>

<style scoped>
.post {
  background: #fff;
  border-radius: 8px;
  padding: 14px 16px;
  margin-bottom: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.post-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #ff8200;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  margin-right: 10px;
  flex-shrink: 0;
}
.post-user {
  font-size: 14px;
  font-weight: 500;
}
.post-time {
  font-size: 12px;
  color: #999;
  margin-left: auto;
}
.post-content {
  font-size: 14px;
  line-height: 1.6;
  word-wrap: break-word;
  white-space: pre-wrap;
}
.post-actions-bar {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #f0f0f0;
}
.btn-delete {
  background: none;
  border: none;
  color: #999;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
}
.btn-delete:hover {
  color: #e74c3c;
}
</style>

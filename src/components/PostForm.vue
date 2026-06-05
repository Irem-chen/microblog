<script setup lang="ts">
import { ref, computed } from 'vue'

const emit = defineEmits<{ submit: [content: string] }>()

const content = ref('')
const charCount = computed(() => `${content.value.length}/280`)
const canSubmit = computed(() => content.value.length > 0 && content.value.length <= 280)

function handleSubmit() {
  if (!canSubmit.value) return
  emit('submit', content.value)
  content.value = ''
}
</script>

<template>
  <div class="post-form">
    <textarea
      v-model="content"
      placeholder="有什么新鲜事想告诉大家？"
      maxlength="280"
      rows="3"
    ></textarea>
    <div class="actions">
      <span class="char-count">{{ charCount }}</span>
      <button :disabled="!canSubmit" @click="handleSubmit">发布</button>
    </div>
  </div>
</template>

<style scoped>
.post-form {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
textarea {
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 10px;
  font-size: 14px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
}
textarea:focus {
  border-color: #ff8200;
}
.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}
.char-count {
  font-size: 12px;
  color: #999;
}
button {
  padding: 8px 20px;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
  background: #ff8200;
  color: #fff;
}
button:disabled {
  background: #ffb867;
  cursor: not-allowed;
}
</style>

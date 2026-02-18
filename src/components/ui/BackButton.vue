<template>
  <button class="back-btn" @click="$emit('back')">
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M12.5 15L7.5 10L12.5 5"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<script setup lang="ts">
defineEmits<{
  back: []
}>()
</script>

<style lang="scss" scoped>
.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--text-primary, #111);
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;

  &:hover {
    background: var(--hover-bg, rgba(0, 0, 0, 0.06));
  }

  &:active {
    scale: 0.92;
  }
}
</style>

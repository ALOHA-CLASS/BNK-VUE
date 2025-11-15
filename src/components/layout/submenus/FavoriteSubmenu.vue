<template>
  <div class="submenu-list">
    <div v-for="item in favorites" :key="item.id" class="favorite-item">
      <button class="favorite-button">
        <div class="favorite-info">
          <span class="favorite-title">{{ item.title }}</span>
          <span class="favorite-path">{{ item.path }}</span>
        </div>
      </button>
      <button 
        class="star-button" 
        @click="removeFavorite(item.id)"
        title="즐겨찾기 해제"
      >
        <Star :size="14" class="star-icon filled" />
      </button>
    </div>
    
    <div v-if="favorites.length === 0" class="empty-state">
      <Star :size="32" class="empty-icon" />
      <p class="empty-text">즐겨찾기가 없습니다</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMenuStore } from '../../../stores/menu'
import { Star } from 'lucide-vue-next'

const menuStore = useMenuStore()

const favorites = computed(() => menuStore.favorites)

function removeFavorite(id) {
  menuStore.removeFavorite(id)
}
</script>

<style scoped>
.submenu-list {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.favorite-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  border-radius: 0.375rem;
  transition: background-color 0.15s ease;
  gap: 0.5rem;
}

.favorite-item:hover {
  background-color: #f3f4f6;
}

.favorite-button {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: left;
  color: var(--muted-foreground);
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

.favorite-button:hover {
  color: var(--foreground);
}

.favorite-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.favorite-title {
  font-size: 0.75rem;
  line-height: 1rem;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.favorite-path {
  font-size: 10px;
  color: #9ca3af;
}

.star-button {
  flex-shrink: 0;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: background-color 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.star-button:hover {
  background-color: #e5e7eb;
}

.star-icon {
  color: #fbbf24;
}

.star-icon.filled {
  fill: #fbbf24;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  text-align: center;
}

.empty-icon {
  color: var(--muted-foreground);
  opacity: 0.5;
  margin-bottom: 0.5rem;
}

.empty-text {
  color: var(--muted-foreground);
  font-size: 0.875rem;
}
</style>

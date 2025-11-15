<template>
  <div class="submenu-list">
    <!-- 즐겨찾기 항목들 -->
    <div v-for="item in favoriteItems" :key="item.id" class="menu-item">
      <button class="menu-button">
        <div class="menu-info">
          <span class="menu-title">{{ item.title }}</span>
          <span class="menu-path">{{ item.path }}</span>
        </div>
      </button>
      <button class="star-button" title="즐겨찾기 해제">
        <Star :size="14" class="star-icon filled" />
      </button>
    </div>

    <!-- 일반 메뉴 항목들 -->
    <button 
      v-for="item in menuItems" 
      :key="item.id" 
      class="simple-menu-button"
    >
      <span class="menu-title">{{ item.title }}</span>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Star } from 'lucide-vue-next'

const favoriteItems = ref([
  { id: 1, title: '기기 상태 모니터링', path: '모니터링 › 기기설정관리' },
  { id: 2, title: '번호표 발급현황 관리', path: '영업점현황' },
  { id: 3, title: '예약 정보 관리', path: '영업점현황' }
])

const menuItems = ref([
  { id: 'consult-1', title: '번호표 발급현황 관리' },
  { id: 'consult-2', title: '예약 정보 관리' },
  { id: 'consult-3', title: '상담 환경 설정' },
  { id: 'consult-4', title: '영업점 업무 설정' },
  { id: 'consult-5', title: '상담 예외 설정' },
  { id: 'consult-6', title: '동 상담실 예약' },
  { id: 'consult-7', title: '상담 스케줄 조회' },
  { id: 'consult-8', title: '공동 상담실 현황 조회' },
  { id: 'consult-9', title: '사전 서류 작성 업무 관리' },
  { id: 'consult-10', title: '사전 서류 작성 항목 관리' },
  { id: 'consult-11', title: '사전 서류 작성 현황 관리' }
])
</script>

<style scoped>
.submenu-list {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  transition: background-color 0.15s ease;
}

.menu-item:hover {
  background-color: #f3f4f6;
}

.menu-button {
  flex: 1;
  display: flex;
  text-align: left;
  color: var(--muted-foreground);
}

.menu-button:hover {
  color: var(--foreground);
}

.menu-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.menu-title {
  font-size: 0.75rem;
  line-height: 1rem;
}

.menu-path {
  font-size: 10px;
  color: #9ca3af;
}

.star-button {
  flex-shrink: 0;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: background-color 0.15s ease;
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

.simple-menu-button {
  width: 100%;
  text-align: left;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  color: var(--muted-foreground);
  border-radius: 0.375rem;
  transition: all 0.15s ease;
}

.simple-menu-button:hover {
  background-color: #f3f4f6;
  color: var(--foreground);
}
</style>

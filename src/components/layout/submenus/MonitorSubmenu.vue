<template>
  <div class="submenu-list">
    <!-- 즐겨찾기 항목들 -->
    <div v-for="item in favoriteItems" :key="item.id" class="menu-item with-favorite">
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

    <!-- 일반 서브메뉴 그룹 -->
    <div v-for="group in menuGroups" :key="group.id" class="menu-group">
      <button class="group-button" @click="toggleGroup(group.id)">
        <div class="group-header">
          <component :is="group.icon" :size="16" />
          <span class="group-title">{{ group.title }}</span>
        </div>
        <ChevronDown 
          :size="16" 
          :class="['chevron-icon', { open: expandedGroups.includes(group.id) }]" 
        />
      </button>
      
      <div v-if="expandedGroups.includes(group.id)" class="group-items">
        <button 
          v-for="subItem in group.items" 
          :key="subItem.id" 
          class="sub-item-button"
        >
          {{ subItem.title }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Star, ChevronDown, Monitor, Settings, Tv, TrendingUp, TriangleAlert } from 'lucide-vue-next'

const favoriteItems = ref([
  { id: 1, title: '기기 상태 모니터링', path: '모니터링 › 기기설정관리' },
  { id: 2, title: '번호표 발급현황 관리', path: '영업점현황' },
  { id: 3, title: '예약 정보 관리', path: '영업점현황' }
])

const menuGroups = ref([
  {
    id: 'device',
    title: '운영기기관리',
    icon: Monitor,
    items: [
      { id: 'device-1', title: '기기 목록' },
      { id: 'device-2', title: '기기 상태' }
    ]
  },
  {
    id: 'settings',
    title: '기기설정관리',
    icon: Settings,
    items: [
      { id: 'settings-1', title: '기기 설정' },
      { id: 'settings-2', title: '환경 설정' }
    ]
  },
  {
    id: 'desk',
    title: '디지털데스크관리',
    icon: Tv,
    items: [
      { id: 'desk-1', title: '데스크 관리' },
      { id: 'desk-2', title: '화면 설정' }
    ]
  },
  {
    id: 'deploy',
    title: '배포관리',
    icon: TrendingUp,
    items: [
      { id: 'deploy-1', title: '배포 현황' },
      { id: 'deploy-2', title: '배포 이력' }
    ]
  },
  {
    id: 'error',
    title: '장애관리',
    icon: TriangleAlert,
    items: [
      { id: 'error-1', title: '장애 현황' },
      { id: 'error-2', title: '장애 이력' }
    ]
  }
])

const expandedGroups = ref([])

function toggleGroup(groupId) {
  const index = expandedGroups.value.indexOf(groupId)
  if (index > -1) {
    expandedGroups.value.splice(index, 1)
  } else {
    expandedGroups.value.push(groupId)
  }
}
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

.menu-group {
  margin-top: 0.25rem;
}

.group-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.625rem 0.75rem;
  color: var(--foreground);
  background-color: var(--muted);
  border-radius: 0.375rem;
  transition: background-color 0.15s ease;
}

.group-button:hover {
  background-color: #f3f4f6;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.group-title {
  font-size: 0.875rem;
}

.chevron-icon {
  transition: transform 0.2s ease;
}

.chevron-icon.open {
  transform: rotate(180deg);
}

.group-items {
  display: flex;
  flex-direction: column;
  padding-left: 0.5rem;
  margin-top: 0.25rem;
}

.sub-item-button {
  width: 100%;
  text-align: left;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  color: var(--muted-foreground);
  border-radius: 0.375rem;
  transition: all 0.15s ease;
}

.sub-item-button:hover {
  background-color: #f3f4f6;
  color: var(--foreground);
}
</style>

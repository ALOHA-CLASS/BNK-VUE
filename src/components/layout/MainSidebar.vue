<template>
  <aside class="main-sidebar">
    <nav class="main-nav">
      <button
        v-for="menu in visibleMenus"
        :key="menu.id"
        :class="['menu-button', { active: isActive(menu.id) }]"
        :style="{ 
          color: isActive(menu.id) ? menu.activeColor : '', 
          backgroundColor: isActive(menu.id) ? menu.activeBg : '' 
        }"
        @click="handleMenuClick(menu.id)"
      >
        <component 
          :is="menu.icon" 
          :class="['menu-icon', { 'star-filled': menu.id === 'favorite' }]" 
        />
        <span class="menu-label">{{ menu.label }}</span>
        <span v-if="menu.badge" class="menu-badge">{{ menu.badge }}</span>
      </button>
    </nav>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useMenuStore } from '../../stores/menu'
import { 
  House, 
  Star, 
  Activity, 
  User, 
  CircleCheck, 
  Server 
} from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const menuStore = useMenuStore()

// 메뉴 정의
const menus = [
  {
    id: 'home',
    label: '홈',
    icon: House,
    activeColor: 'var(--menu-home-text)',
    activeBg: 'var(--menu-home-bg)',
    badge: null
  },
  {
    id: 'favorite',
    label: '즐겨찾기',
    icon: Star,
    activeColor: 'var(--menu-favorite-text)',
    activeBg: 'var(--menu-favorite-bg)',
    badge: computed(() => menuStore.favorites.length)
  },
  {
    id: 'monitor',
    label: '관제',
    icon: Activity,
    activeColor: 'var(--menu-monitor-text)',
    activeBg: 'var(--menu-monitor-bg)',
    badge: null
  },
  {
    id: 'consult',
    label: '상담관리',
    icon: User,
    activeColor: 'var(--menu-consult-text)',
    activeBg: 'var(--menu-consult-bg)',
    badge: null
  },
  {
    id: 'auth',
    label: '인증발권',
    icon: CircleCheck,
    activeColor: 'var(--menu-auth-text)',
    activeBg: 'var(--menu-auth-bg)',
    badge: null
  },
  {
    id: 'system',
    label: '시스템',
    icon: Server,
    activeColor: 'var(--menu-system-text)',
    activeBg: 'var(--menu-system-bg)',
    badge: null
  }
]

// 권한에 따라 보이는 메뉴
const visibleMenus = computed(() => {
  return menus.filter(menu => authStore.hasAccess(menu.id))
})

function isActive(menuId) {
  return menuStore.activeMenu === menuId
}

function handleMenuClick(menuId) {
  menuStore.setActiveMenu(menuId)
  router.push(`/${menuId}`)
}
</script>

<style scoped>
.main-sidebar {
  position: fixed;
  left: 0;
  top: 73px;
  bottom: 0;
  width: 80px;
  background-color: var(--sidebar);
  border-right: 1px solid var(--sidebar-border);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 0;
  z-index: 50;
}

.main-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  padding: 0 0.5rem;
}

.menu-button {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 0.5rem;
  border-radius: var(--radius);
  transition: all 0.15s ease;
  color: var(--muted-foreground);
  background: transparent;
  border: none;
  cursor: pointer;
}

.menu-button:hover {
  background-color: #f9fafb;
}

.menu-button.active {
  font-weight: var(--font-weight-medium);
}

.menu-icon {
  width: 24px;
  height: 24px;
  margin-bottom: 0.25rem;
}

.menu-button.active .menu-icon {
  stroke-width: 2.5;
}

.menu-label {
  font-size: 10px;
  text-align: center;
  line-height: 1.2;
  max-width: 100%;
}

.menu-badge {
  position: absolute;
  top: -0.25rem;
  right: -0.25rem;
  width: 16px;
  height: 16px;
  background-color: #f59e0b;
  color: white;
  border-radius: 9999px;
  font-size: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-medium);
}

/* Star icon fill for favorite menu */
.star-filled {
  fill: #fbbf24;
  stroke: #fbbf24;
}
</style>

<template>
  <Transition name="submenu">
    <div v-if="menuStore.isSubmenuOpen && currentSubmenuComponent" class="submenu-container">
      <div class="submenu-header">
        <h3 class="submenu-title">
          <component v-if="currentMenuIcon" :is="currentMenuIcon" class="submenu-icon" />
          <span>{{ currentMenuLabel }}</span>
        </h3>
        <button class="close-button" @click="menuStore.closeSubmenu" title="메뉴 접기">
          <ChevronLeft :size="20" />
        </button>
      </div>

      <div class="submenu-content">
        <component :is="currentSubmenuComponent" />
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, markRaw } from 'vue'
import { useMenuStore } from '../../stores/menu'
import { ChevronLeft, Star, Activity, User, CircleCheck, Server, House } from 'lucide-vue-next'
import FavoriteSubmenu from './submenus/FavoriteSubmenu.vue'
import MonitorSubmenu from './submenus/MonitorSubmenu.vue'
import ConsultSubmenu from './submenus/ConsultSubmenu.vue'
import AuthSubmenu from './submenus/AuthSubmenu.vue'
import SystemSubmenu from './submenus/SystemSubmenu.vue'

const menuStore = useMenuStore()

const menuConfig = {
  home: { label: '홈', icon: markRaw(House), component: null },
  favorite: { label: '즐겨찾기', icon: markRaw(Star), component: markRaw(FavoriteSubmenu) },
  monitor: { label: '관제', icon: markRaw(Activity), component: markRaw(MonitorSubmenu) },
  consult: { label: '상담관리', icon: markRaw(User), component: markRaw(ConsultSubmenu) },
  auth: { label: '인증발권', icon: markRaw(CircleCheck), component: markRaw(AuthSubmenu) },
  system: { label: '시스템', icon: markRaw(Server), component: markRaw(SystemSubmenu) }
}

const currentMenuLabel = computed(() => {
  return menuConfig[menuStore.activeMenu]?.label || ''
})

const currentMenuIcon = computed(() => {
  return menuConfig[menuStore.activeMenu]?.icon
})

const currentSubmenuComponent = computed(() => {
  return menuConfig[menuStore.activeMenu]?.component
})
</script>

<style scoped>
.submenu-container {
  position: fixed;
  left: 80px;
  top: 73px;
  bottom: 0;
  width: 256px;
  background-color: var(--card);
  border-right: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  z-index: 40;
}

.submenu-header {
  padding: 1rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.submenu-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--foreground);
  font-size: 1rem;
  font-weight: var(--font-weight-medium);
  margin: 0;
}

.submenu-icon {
  width: 20px;
  height: 20px;
}

.close-button {
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: background-color 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted-foreground);
}

.close-button:hover {
  background-color: var(--muted);
}

.submenu-content {
  flex: 1;
  overflow-y: auto;
  padding: 0.75rem;
}

/* Transition */
.submenu-enter-active,
.submenu-leave-active {
  transition: all 0.2s ease;
}

.submenu-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.submenu-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}
</style>

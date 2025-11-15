import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // 권한 타입: 'admin' (IT/본부관리자) 또는 'branch' (영업점관리자)
  const userRole = ref('admin')

  // 권한별 메뉴 정의
  const adminMenus = ['home', 'favorite', 'monitor', 'consult', 'auth', 'system']
  const branchMenus = ['home', 'favorite', 'monitor', 'consult']

  // 현재 권한에 따른 메뉴 목록
  const availableMenus = computed(() => {
    return userRole.value === 'admin' ? adminMenus : branchMenus
  })

  // 권한 변경
  function setUserRole(role) {
    userRole.value = role
  }

  // 메뉴 접근 권한 확인
  function hasAccess(menuId) {
    return availableMenus.value.includes(menuId)
  }

  return {
    userRole,
    availableMenus,
    setUserRole,
    hasAccess
  }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMenuStore = defineStore('menu', () => {
  // 현재 선택된 메인 메뉴
  const activeMenu = ref('home')
  
  // 서브메뉴 열림/닫힘 상태
  const isSubmenuOpen = ref(false)
  
  // 즐겨찾기 목록
  const favorites = ref([
    {
      id: 1,
      title: '기기 상태 모니터링',
      path: '모니터링 › 기기설정관리'
    },
    {
      id: 2,
      title: '기기 상태 모니터링',
      path: '관제 › 기기설정관리'
    },
    {
      id: 3,
      title: '번호표 발급현황 관리',
      path: '영업점현황'
    },
    {
      id: 4,
      title: '예약 정보 관리',
      path: '영업점현황'
    },
    {
      id: 5,
      title: '번호표 발급현황 관리',
      path: '상담예약관리'
    },
    {
      id: 6,
      title: '예약 정보 관리',
      path: '상담예약관리'
    }
  ])

  // 메뉴 변경
  function setActiveMenu(menuId) {
    activeMenu.value = menuId
    isSubmenuOpen.value = true
  }

  // 서브메뉴 토글
  function toggleSubmenu() {
    isSubmenuOpen.value = !isSubmenuOpen.value
  }

  // 서브메뉴 닫기
  function closeSubmenu() {
    isSubmenuOpen.value = false
  }

  // 즐겨찾기 추가
  function addFavorite(item) {
    favorites.value.push({
      id: Date.now(),
      ...item
    })
  }

  // 즐겨찾기 제거
  function removeFavorite(id) {
    const index = favorites.value.findIndex(item => item.id === id)
    if (index > -1) {
      favorites.value.splice(index, 1)
    }
  }

  return {
    activeMenu,
    isSubmenuOpen,
    favorites,
    setActiveMenu,
    toggleSubmenu,
    closeSubmenu,
    addFavorite,
    removeFavorite
  }
})

<template>
  <header class="header">
    <div class="header-content">
      <div class="header-left">
        <div class="logo-container">
          <img src="/bnk-logo.png" alt="BNK Logo" class="logo" />
        </div>
        <div class="divider"></div>
        <h1 class="header-title">ICS 통합관리자</h1>
      </div>
      
      <div class="header-center">
        <div class="role-selector">
          <span class="role-label">권한 선택</span>
          <div class="role-options">
            <button 
              class="role-option"
              :class="{ active: currentRole === 'admin' }"
              @click="setRole('admin')"
            >
              <span class="radio-icon"></span>
              <span>IT/본부관리자</span>
            </button>
            <button 
              class="role-option"
              :class="{ active: currentRole === 'branch' }"
              @click="setRole('branch')"
            >
              <span class="radio-icon"></span>
              <span>영업점관리자</span>
            </button>
          </div>
        </div>
      </div>
      
      <div class="header-right">
        <button class="download-button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M14 10v2.667A1.333 1.333 0 0 1 12.667 14H3.333A1.333 1.333 0 0 1 2 12.667V10" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4.667 6.667 8 10l3.333-3.333M8 10V2" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>프로그램 다운로드</span>
        </button>
        
        <div class="user-info">
          <div class="user-avatar">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16.667 17.5v-1.667a3.333 3.333 0 0 0-3.334-3.333H6.667a3.333 3.333 0 0 0-3.334 3.333V17.5" stroke="currentColor" stroke-width="1.667" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10 9.167a3.333 3.333 0 1 0 0-6.667 3.333 3.333 0 0 0 0 6.667Z" stroke="currentColor" stroke-width="1.667" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="user-details">
            <div class="user-name">관리자</div>
            <div class="user-branch">강남지점 · admin@bank.com</div>
          </div>
          <button class="logout-button" title="로그아웃">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V3.33333C2 2.97971 2.14048 2.64057 2.39052 2.39052C2.64057 2.14048 2.97971 2 3.33333 2H6" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.6667 11.3333L14 8L10.6667 4.66667M14 8H6" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()

const currentRole = computed(() => authStore.userRole)

const setRole = (role) => {
  authStore.setUserRole(role)
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 73px;
  background-color: #101828;
  border-bottom: 1px solid #1E2939;
  box-shadow: 0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.header-content {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
}

/* Left Section */
.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.logo-container {
  height: 32px;
  display: flex;
  align-items: center;
}

.logo {
  height: 100%;
  width: auto;
}

.divider {
  width: 1px;
  height: 32px;
  background: #364153;
}

.header-title {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #FFFFFF;
  margin: 0;
}

/* Center Section */
.header-center {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
}

/* Right Section */
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  justify-content: flex-end;
}

/* Role Selector */
.role-selector {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  height: 38px;
  background: #1E2939;
  border: 1px solid #364153;
  border-radius: 8px;
}

.role-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #D1D5DC;
}

.role-options {
  display: flex;
  gap: 16px;
}

.role-option {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #D1D5DC;
  transition: color 0.2s;
}

.role-option:hover {
  color: #FFFFFF;
}

.role-option.active {
  color: #C8102E;
}

.radio-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid currentColor;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.role-option.active .radio-icon::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

/* Download Button */
.download-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  height: 32px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #364153;
  cursor: pointer;
  transition: all 0.2s;
}

.download-button:hover {
  background: #F9FAFB;
  border-color: #D1D5DC;
}

.download-button svg {
  color: #364153;
}

/* User Info */
.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #364153;
  border-radius: 50%;
}

.user-avatar svg {
  color: #D1D5DC;
}

.user-details {
  text-align: left;
}

.user-name {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #FFFFFF;
}

.user-branch {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: #99A1AF;
}

.logout-button {
  width: 36px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.logout-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.logout-button svg {
  color: #99A1AF;
}
</style>

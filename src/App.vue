<template>
  <div id="app">
    <AppHeader />
    <MainSidebar />
    <SubMenu />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import MainSidebar from './components/layout/MainSidebar.vue'
import SubMenu from './components/layout/SubMenu.vue'
</script>

<style>
@import './assets/css/variables.css';
@import './assets/css/global.css';

#app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
}

.main-content {
  position: fixed;
  top: 73px;
  left: 80px;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  background-color: var(--background);
}
</style>

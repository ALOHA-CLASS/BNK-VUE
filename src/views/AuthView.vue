<template>
  <div class="page-container">
    <div class="page-header">
      <h1 class="page-title">인증발권</h1>
    </div>
    <div class="page-content">
      <p class="page-description">인증 및 발권 관리 페이지입니다.</p>
    </div>
  </div>
</template>

<style scoped>
.page-container {
  padding: 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 1.5rem;
  font-weight: var(--font-weight-medium);
  color: var(--foreground);
}

.page-content {
  background-color: var(--card);
  border-radius: var(--radius);
  padding: 2rem;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
}

.page-description {
  color: var(--muted-foreground);
}
</style>

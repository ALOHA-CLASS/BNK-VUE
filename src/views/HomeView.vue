<template>
  <div class="dashboard-container">
    <!-- Tab Navigation -->
    <div class="tab-navigation">
      <button 
        class="tab-button"
        :class="{ active: activeTab === 'monitoring' }"
        @click="activeTab = 'monitoring'"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>
        </svg>
        <span>모니터링</span>
      </button>
      <button 
        class="tab-button"
        :class="{ active: activeTab === 'branch' }"
        @click="activeTab = 'branch'"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3.33 14v-1.67a3.33 3.33 0 0 1 3.34-3.33h2.66a3.33 3.33 0 0 1 3.34 3.33V14" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M8 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>영업점현황</span>
      </button>
    </div>

    <!-- Filter Area -->
    <div class="filter-card">
      <div class="filter-row">
        <!-- Branch Filter -->
        <div class="filter-group">
          <label class="filter-label">조회영업점</label>
          <div class="filter-controls">
            <div v-if="isAdmin" style="display: flex; gap: 8px;">
              <button class="filter-dropdown" @click="toggleBranchDropdown">
                <span>{{ selectedBranch }}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4.67 6.67L8 10l3.33-3.33" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <div v-if="showBranchDropdown" class="branch-dropdown-overlay" @click="closeBranchDropdown">
                <div class="branch-dropdown-content" @click.stop>
                  <div class="branch-search-wrapper">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="m21 21-4.3-4.3"/>
                    </svg>
                    <input 
                      v-model="branchSearchQuery" 
                      type="text" 
                      placeholder="영업점 검색..." 
                      class="branch-search-input"
                      @input="filterBranches"
                    />
                  </div>
                  <div class="branch-list">
                    <div 
                      v-for="branch in filteredBranches" 
                      :key="branch.value"
                      class="branch-item"
                      :class="{ selected: selectedBranch === branch.label }"
                      @click="selectBranch(branch.label)"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon" :class="{ visible: selectedBranch === branch.label }">
                        <path d="M20 6 9 17l-5-5"/>
                      </svg>
                      {{ branch.label }}({{ branch.code }})
                    </div>
                  </div>
                </div>
              </div>
              <div class="sort-buttons">
                <button class="sort-btn" :class="{ active: sortOrder === 'name' }" @click="sortOrder = 'name'; filterBranches()">점명순</button>
                <button class="sort-btn" :class="{ active: sortOrder === 'code' }" @click="sortOrder = 'code'; filterBranches()">점번순</button>
              </div>
            </div>
            <div v-else class="branch-display">
              <span class="branch-name">{{ selectedBranch }}</span>
            </div>
          </div>
        </div>

        <div v-if="isAdmin" class="filter-divider"></div>

        <!-- Date Filter -->
        <div class="filter-group flex-1">
          <label class="filter-label">조회기간</label>
          <div class="filter-controls">
            <div class="date-picker-group">
              <VueDatePicker v-model="startDate" :enable-time-picker="false" auto-apply :clearable="false">
                <template #dp-input="{ value }">
                  <button class="date-picker">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M12.67 2.67H3.33c-.37 0-.66.3-.66.66v9.34c0 .37.3.66.66.66h9.34c.37 0 .66-.3.66-.66V3.33c0-.37-.3-.66-.66-.66ZM10.67 1.33v2.67M5.33 1.33v2.67M2.67 6.67h10.66" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>{{ formatDisplayDate(startDate) }}</span>
                  </button>
                </template>
              </VueDatePicker>
            </div>
            <span class="date-separator">~</span>
            <div class="date-picker-group">
              <VueDatePicker v-model="endDate" :enable-time-picker="false" auto-apply :clearable="false">
                <template #dp-input="{ value }">
                  <button class="date-picker">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M12.67 2.67H3.33c-.37 0-.66.3-.66.66v9.34c0 .37.3.66.66.66h9.34c.37 0 .66-.3.66-.66V3.33c0-.37-.3-.66-.66-.66ZM10.67 1.33v2.67M5.33 1.33v2.67M2.67 6.67h10.66" stroke="currentColor" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>{{ formatDisplayDate(endDate) }}</span>
                  </button>
                </template>
              </VueDatePicker>
            </div>
            <div class="period-buttons">
              <button class="period-btn" :class="{ active: selectedPeriod === 0 }" @click="setPeriod(0)">오늘</button>
              <button class="period-btn" :class="{ active: selectedPeriod === 7 }" @click="setPeriod(7)">1주일</button>
              <button class="period-btn" :class="{ active: selectedPeriod === 30 }" @click="setPeriod(30)">1개월</button>
              <button class="period-btn" :class="{ active: selectedPeriod === 90 }" @click="setPeriod(90)">3개월</button>
              <button class="period-btn" :class="{ active: selectedPeriod === 180 }" @click="setPeriod(180)">6개월</button>
            </div>
          </div>
        </div>

        <button class="refresh-button" @click="refreshData">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
            <path d="M21 3v5h-5"/>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
            <path d="M8 16H3v5"/>
          </svg>
          <span>새로고침</span>
        </button>
      </div>
    </div>

    <!-- Monitoring Tab Content -->
    <div v-if="activeTab === 'monitoring'" class="tab-content">

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-text">
              <p class="stat-label">내점 고객</p>
              <p class="stat-value">{{ currentStats.visitors }}명</p>
            </div>
            <div class="stat-icon" style="background: #EFF6FF;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#155DFC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="9" cy="7" r="4" stroke="#155DFC" stroke-width="2"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#155DFC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-text">
              <p class="stat-label">대기 고객</p>
              <p class="stat-value">{{ currentStats.waiting }}명</p>
            </div>
            <div class="stat-icon" style="background: #FFF7ED;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#F54900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 6v6l4 2" stroke="#F54900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-text">
              <p class="stat-label">처리완료 고객 수</p>
              <p class="stat-value">{{ currentStats.completed }}건</p>
            </div>
            <div class="stat-icon" style="background: #F0FDF4;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="#00A63E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22 4 12 14.01l-3-3" stroke="#00A63E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-text">
              <p class="stat-label">평균 대기시간</p>
              <p class="stat-value">{{ currentStats.avgWaitTime }}분</p>
            </div>
            <div class="stat-icon" style="background: #FAF5FF;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9810FA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="charts-row">
        <!-- Channel Distribution -->
        <div class="chart-card">
          <div class="chart-header">
            <h4 class="chart-title">채널별 번호표 발급 현황</h4>
          </div>
          <div class="chart-content pie-layout">
            <div class="pie-chart-container">
              <Pie :data="channelChartData" :options="pieChartOptions" />
            </div>
            <div class="chart-legend">
              <div v-for="(item, index) in channelChartData.labels" :key="item" class="legend-item">
                <div class="legend-color" :style="{ background: channelChartData.datasets[0].backgroundColor[index] }"></div>
                <div class="legend-text">
                  <p class="legend-label">{{ item }}</p>
                  <p class="legend-value">{{ channelChartData.datasets[0].data[index] }}건 ({{ getPercentage(channelChartData.datasets[0].data[index], channelChartData.datasets[0].data) }}%)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Kiosk Status -->
        <div class="chart-card">
          <div class="chart-header">
            <h4 class="chart-title">순번기 현황</h4>
          </div>
          <div class="chart-content">
            <div class="kiosk-stats">
              <div class="kiosk-stat kiosk-stat-total">
                <p class="kiosk-label">설치대수</p>
                <p class="kiosk-value">{{ kioskStatus.total }}대</p>
              </div>
              <div class="kiosk-stat kiosk-stat-normal">
                <p class="kiosk-label">정상</p>
                <p class="kiosk-value">{{ kioskStatus.normal }}대</p>
              </div>
              <div class="kiosk-stat kiosk-stat-error" :class="{ 'animate-ring-pulse': kioskStatus.error > 0 }">
                <p class="kiosk-label">장애</p>
                <p class="kiosk-value">{{ kioskStatus.error }}대</p>
              </div>
            </div>
            <div v-if="kioskStatus.error > 0" class="kiosk-alerts">
              <div v-for="(alert, index) in kioskAlerts" :key="index" class="alert-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6" stroke="#E17100" stroke-width="1.333"/>
                  <path d="M8 5.33v2.67M8 10.67h.01" stroke="#E17100" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <p class="alert-text">{{ alert }}</p>
              </div>
            </div>
            <div class="kiosk-actions">
              <button class="action-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor w-3.5 h-3.5" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>
                <span>실시간모니터링</span>
              </button>
              <button class="action-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-ordered w-3.5 h-3.5" aria-hidden="true"><path d="M11 5h10"></path><path d="M11 12h10"></path><path d="M11 19h10"></path><path d="M4 4h1v5"></path><path d="M4 9h2"></path><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"></path></svg>
                <span>순번기 대기현황</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Business Type Distribution -->
        <div class="chart-card">
          <div class="chart-header">
            <h4 class="chart-title">업무 유형별 분포</h4>
            <div class="chart-filters">
              <button class="filter-btn" :class="{ active: businessFilter === 'all' }" @click="businessFilter = 'all'">전체</button>
              <button class="filter-btn" :class="{ active: businessFilter === 'kiosk' }" @click="businessFilter = 'kiosk'">순번기</button>
              <button class="filter-btn" :class="{ active: businessFilter === 'mobile' }" @click="businessFilter = 'mobile'">모바일</button>
            </div>
          </div>
          <div class="chart-content pie-layout">
            <div class="pie-chart-container">
              <Pie :data="businessChartData" :options="pieChartOptions" />
            </div>
            <div class="chart-legend">
              <div v-for="(item, index) in businessChartData.labels" :key="item" class="legend-item">
                <div class="legend-color" :style="{ background: businessChartData.datasets[0].backgroundColor[index] }"></div>
                <div class="legend-text">
                  <p class="legend-label">{{ item }}</p>
                  <p class="legend-value">{{ businessChartData.datasets[0].data[index] }}건 ({{ getPercentage(businessChartData.datasets[0].data[index], businessChartData.datasets[0].data) }}%)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Time Charts -->
      <div class="charts-row">
        <!-- Hourly Visits -->
        <div class="chart-card flex-1">
          <div class="chart-header">
            <h4 class="chart-title">시간대별 평균 내방 건수</h4>
            <div class="chart-filters">
              <button class="filter-btn" :class="{ active: hourlyPeriod === 7 }" @click="hourlyPeriod = 7">1주일</button>
              <button class="filter-btn" :class="{ active: hourlyPeriod === 30 }" @click="hourlyPeriod = 30">1개월</button>
              <button class="filter-btn" :class="{ active: hourlyPeriod === 90 }" @click="hourlyPeriod = 90">3개월</button>
            </div>
          </div>
          <div class="chart-content">
            <Line :data="hourlyChartData" :options="lineChartOptions" />
          </div>
        </div>

        <!-- Daily Visits -->
        <div class="chart-card flex-1">
          <div class="chart-header">
            <h4 class="chart-title">요일별 평균 내방 건수</h4>
            <div class="chart-filters">
              <button class="filter-btn" :class="{ active: dailyPeriod === 30 }" @click="dailyPeriod = 30">1개월</button>
              <button class="filter-btn" :class="{ active: dailyPeriod === 90 }" @click="dailyPeriod = 90">3개월</button>
              <button class="filter-btn" :class="{ active: dailyPeriod === 180 }" @click="dailyPeriod = 180">6개월</button>
            </div>
          </div>
          <div class="chart-content">
            <Bar :data="dailyChartData" :options="barChartOptions" />
          </div>
        </div>
      </div>
    </div>

    <!-- Branch Status Tab Content -->
    <div v-if="activeTab === 'branch'" class="tab-content">
      <!-- Reservation Stats Row -->
      <div class="branch-stats-container">
        <!-- My Reservations Card -->
        <div class="branch-stat-card">
          <div class="branch-stat-content">
            <div class="branch-stat-header">
              <div class="branch-stat-title-row">
                <p class="branch-stat-label">나의 예약</p>
                <div class="branch-stat-count-group">
                  <span class="branch-stat-count">{{ myReservations.total }}건</span>
                  <span class="arrival-badge">{{ myReservations.arrivalMsg }}</span>
                </div>
              </div>
              <div class="branch-stat-icon blue-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-check w-6 h-6 text-blue-600" aria-hidden="true"><path d="m16 11 2 2 4-4"></path><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              </div>
            </div>
            <div class="branch-stat-divider"></div>
            <div class="branch-stat-details">
              <div class="branch-stat-detail-item">
                <p class="detail-label">상담예정</p>
                <p class="detail-value">{{ myReservations.scheduled }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">상담완료</p>
                <p class="detail-value">{{ myReservations.completed }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">방문안함</p>
                <p class="detail-value">{{ myReservations.noShow }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">노쇼율</p>
                <p class="detail-value">{{ myReservations.noShowRate }}%</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Branch Reservations Card -->
        <div class="branch-stat-card">
          <div class="branch-stat-content">
            <div class="branch-stat-header">
              <div class="branch-stat-title-row">
                <p class="branch-stat-label">영업점 예약</p>
                <span class="branch-stat-count">{{ branchReservations.total }}건</span>
              </div>
              <div class="branch-stat-icon green-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building2 lucide-building-2 w-6 h-6 text-green-600" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
              </div>
            </div>
            <div class="branch-stat-divider"></div>
            <div class="branch-stat-details">
              <div class="branch-stat-detail-item">
                <p class="detail-label">상담예정</p>
                <p class="detail-value">{{ branchReservations.scheduled }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">상담완료</p>
                <p class="detail-value">{{ branchReservations.completed }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">방문안함</p>
                <p class="detail-value">{{ branchReservations.noShow }}건</p>
              </div>
              <div class="branch-stat-detail-item">
                <p class="detail-label">노쇼율</p>
                <p class="detail-value">{{ branchReservations.noShowRate }}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Reservation Detail Card -->
      <div class="reservation-detail-card">
        <div class="reservation-detail-header">
          <h3 class="reservation-detail-title">예약 현황 상세</h3>
          <div class="reservation-tab-buttons">
            <button 
              class="reservation-tab-btn" 
              :class="{ active: detailTab === 'my' }"
              @click="detailTab = 'my'"
            >
              나의 예약
            </button>
            <button 
              class="reservation-tab-btn" 
              :class="{ active: detailTab === 'branch' }"
              @click="detailTab = 'branch'"
            >
              영업점 예약
            </button>
          </div>
        </div>

        <!-- Business Type Legend & Date -->
        <div class="reservation-detail-info">
          <div class="business-type-legend">
            <div class="legend-tag" v-for="(type, index) in businessTypes" :key="index">
              <span class="legend-dot" :style="{ background: type.color }"></span>
              <span class="legend-text">{{ type.name }}</span>
            </div>
          </div>
          <p class="current-date-display">{{ currentDateDisplay }}</p>
        </div>

        <!-- Schedule Table - My Reservations View -->
        <div v-if="detailTab === 'my'" class="schedule-grid-wrapper">
          <div class="schedule-grid">
            <!-- Header Row -->
            <div class="schedule-header-row">
              <div class="schedule-header-cell time-header">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 3.5v2.33" stroke="#99A1AF" stroke-width="1.167" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="7" cy="7" r="5.833" stroke="#99A1AF" stroke-width="1.167"/>
                </svg>
                <span>요일 / 시간</span>
              </div>
              <div v-for="time in timeSlots" :key="time" class="schedule-header-cell">
                {{ time }}
              </div>
            </div>

            <!-- Day Rows -->
            <div v-for="day in scheduleDays" :key="day.date" class="schedule-day-row">
              <div class="schedule-day-header">
                <p class="day-date-text">{{ day.displayDate }}</p>
                <p class="day-count-text">{{ day.count }}건</p>
              </div>
              <div v-for="time in timeSlots" :key="time" class="schedule-time-cell">
                <div 
                  v-for="booking in getBookingsForDayTime(day.date, time)" 
                  :key="booking.id"
                  class="booking-card"
                  :class="booking.colorClass"
                >
                  <div class="booking-info">
                    <div class="booking-name-row">
                      <p class="booking-name">{{ booking.name }}</p>
                      <p class="booking-number">(#{{ booking.number }})</p>
                    </div>
                    <span class="booking-status" :class="booking.statusClass">{{ booking.status }}</span>
                  </div>
                  <p class="booking-type">{{ booking.type }}</p>
                </div>
                <p v-if="getBookingsForDayTime(day.date, time).length === 0" class="empty-slot">-</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Schedule Table - Branch Reservations View (Counselor-based) -->
        <div v-else class="counselor-schedule-wrapper">
          <div class="counselor-schedule-grid">
            <!-- Header Row -->
            <div class="counselor-header-row">
              <div class="counselor-header-cell time-header">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 3.5v2.33" stroke="#99A1AF" stroke-width="1.167" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="7" cy="7" r="5.833" stroke="#99A1AF" stroke-width="1.167"/>
                </svg>
                <span>상담사 / 시간</span>
              </div>
              <div v-for="time in timeSlots" :key="time" class="counselor-header-cell">
                {{ time }}
              </div>
            </div>

            <!-- Counselor Rows -->
            <div v-for="counselor in displayedCounselors" :key="counselor.id" class="counselor-row">
              <div class="counselor-info-cell">
                <div class="counselor-avatar">
                  <span class="avatar-initials">{{ counselor.initials }}</span>
                </div>
                <div class="counselor-details">
                  <p class="counselor-name">{{ counselor.name }}</p>
                  <p class="counselor-position">{{ counselor.position }}</p>
                </div>
              </div>
              <div v-for="time in timeSlots" :key="time" class="counselor-time-cell">
                <div 
                  v-for="booking in getCounselorBooking(counselor.id, time)" 
                  :key="booking.id"
                  class="counselor-booking-card"
                  :class="booking.colorClass"
                >
                  <div class="booking-info">
                    <div class="booking-name-row">
                      <p class="booking-name">{{ booking.name }}</p>
                      <p class="booking-number">(#{{ booking.number }})</p>
                    </div>
                    <span class="booking-status" :class="booking.statusClass">{{ booking.status }}</span>
                  </div>
                  <p class="booking-type">{{ booking.type }}</p>
                </div>
                <p v-if="getCounselorBooking(counselor.id, time).length === 0" class="empty-slot">-</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Simplified View Button -->
        <button class="simplified-view-btn" @click="simplifiedView = !simplifiedView">
          <span>{{ simplifiedView ? '자세히보기' : '간단히보기' }}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" :style="{ transform: simplifiedView ? 'rotate(0deg)' : 'rotate(180deg)' }">
            <path d="M2.5 4l3.5 3.5L9.5 4" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { Pie, Line, Bar } from 'vue-chartjs'
import { VueDatePicker } from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const authStore = useAuthStore()
const isAdmin = computed(() => authStore.userRole === 'admin')

// Branch dropdown state
const selectedBranch = ref('전체 영업점')
const showBranchDropdown = ref(false)
const branchSearchQuery = ref('')
const sortOrder = ref('name')

const branches = ref([
  { value: 'all', label: '전체 영업점', code: '000' },
  { value: 'main', label: '부산본점', code: '001' },
  { value: 'seomyeon', label: '서면지점', code: '012' },
  { value: 'haeundae', label: '해운대지점', code: '023' },
  { value: 'gwangalli', label: '광안리지점', code: '034' },
  { value: 'nampodong', label: '남포동지점', code: '045' },
  { value: 'dongnae', label: '동래지점', code: '056' },
  { value: 'sajik', label: '사직지점', code: '067' },
  { value: 'yeonsan', label: '연산지점', code: '078' },
  { value: 'pusandae', label: '부산대지점', code: '089' },
  { value: 'suyeong', label: '수영지점', code: '090' },
  { value: 'beomnae', label: '범내골지점', code: '101' }
])

const filteredBranches = ref([...branches.value])

// Set default branch based on user role
onMounted(() => {
  if (!isAdmin.value) {
    // 영업점관리자의 경우 범내골지점으로 고정
    selectedBranch.value = '범내골지점'
  }
  setPeriod(180) // 기본 6개월
})

const toggleBranchDropdown = () => {
  showBranchDropdown.value = !showBranchDropdown.value
  if (showBranchDropdown.value) {
    branchSearchQuery.value = ''
    filterBranches()
  }
}

const closeBranchDropdown = () => {
  showBranchDropdown.value = false
}

const selectBranch = (branchLabel) => {
  selectedBranch.value = branchLabel
  closeBranchDropdown()
}

const filterBranches = () => {
  const query = branchSearchQuery.value.toLowerCase()
  let filtered = branches.value.filter(branch => 
    branch.label.toLowerCase().includes(query) || 
    branch.code.includes(query)
  )
  
  // Sort based on sortOrder
  if (sortOrder.value === 'name') {
    filtered.sort((a, b) => a.label.localeCompare(b.label, 'ko'))
  } else {
    filtered.sort((a, b) => a.code.localeCompare(b.code))
  }
  
  filteredBranches.value = filtered
}

// Tab state
const activeTab = ref('monitoring')
const branchSubTab = ref('myReservation')

// Filter state
const startDate = ref(new Date())
const endDate = ref(new Date())
const selectedPeriod = ref(0)
const businessFilter = ref('all')
const hourlyPeriod = ref(7)
const dailyPeriod = ref(30)

const formatDisplayDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Sample data sets for random refresh
const sampleDataSets = [
  {
    visitors: 156,
    waiting: 23,
    completed: 98,
    avgWaitTime: 12,
    channel: [45, 32],
    business: [35, 28, 20, 17],
    kiosk: { total: 10, normal: 8, error: 2 }
  },
  {
    visitors: 142,
    waiting: 18,
    completed: 105,
    avgWaitTime: 10,
    channel: [52, 38],
    business: [40, 25, 18, 22],
    kiosk: { total: 10, normal: 9, error: 1 }
  },
  {
    visitors: 168,
    waiting: 31,
    completed: 89,
    avgWaitTime: 15,
    channel: [38, 41],
    business: [32, 30, 25, 15],
    kiosk: { total: 10, normal: 7, error: 3 }
  },
  {
    visitors: 135,
    waiting: 15,
    completed: 112,
    avgWaitTime: 8,
    channel: [60, 28],
    business: [38, 32, 15, 20],
    kiosk: { total: 10, normal: 10, error: 0 }
  },
  {
    visitors: 151,
    waiting: 27,
    completed: 95,
    avgWaitTime: 13,
    channel: [42, 35],
    business: [30, 28, 22, 18],
    kiosk: { total: 10, normal: 8, error: 2 }
  }
]

const currentDataIndex = ref(0)
const currentStats = computed(() => sampleDataSets[currentDataIndex.value])

// Kiosk status
const kioskStatus = computed(() => currentStats.value.kiosk)
const kioskAlerts = ref([
  '범내골지점 03번 순번기 - 용지부족 (10분 전)',
  '서면지점 01번 컨시어지 - 네트워크 오류 (15분 전)'
])

// Date functions
const setPeriod = (days) => {
  selectedPeriod.value = days
  const today = new Date()
  endDate.value = today
  
  if (days === 0) {
    startDate.value = new Date(today)
  } else {
    const startDay = new Date(today)
    startDay.setDate(startDay.getDate() - days)
    startDate.value = startDay
  }
}

const formatDate = (date) => {
  return date.toISOString().split('T')[0]
}

const refreshData = () => {
  currentDataIndex.value = (currentDataIndex.value + 1) % sampleDataSets.length
  
  // 영업점현황 데이터 랜덤 갱신
  refreshBranchData()
}

const getPercentage = (value, array) => {
  const total = array.reduce((a, b) => a + b, 0)
  return ((value / total) * 100).toFixed(1)
}

// Chart data
const channelChartData = computed(() => ({
  labels: ['순번기', '모바일'],
  datasets: [{
    data: currentStats.value.channel,
    backgroundColor: ['#3b82f6', '#10b981'],
    borderColor: '#fff',
    borderWidth: 2
  }]
}))

const businessChartData = computed(() => ({
  labels: ['개인대출', '일반창구', '기업대출', '신규/해지/상담'],
  datasets: [{
    data: currentStats.value.business,
    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
    borderColor: '#fff',
    borderWidth: 2
  }]
}))

const hourlyChartData = ref({
  labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
  datasets: [{
    label: '내방 건수',
    data: [25, 45, 52, 20, 35, 58, 58, 42],
    borderColor: '#3b82f6',
    backgroundColor: '#fff',
    borderWidth: 2,
    tension: 0.4,
    pointRadius: 3,
    pointBackgroundColor: '#fff',
    pointBorderColor: '#3b82f6',
    pointBorderWidth: 2
  }]
})

const dailyChartData = ref({
  labels: ['월', '화', '수', '목', '금'],
  datasets: [{
    label: '내방 건수',
    data: [32, 28, 40, 42, 38],
    backgroundColor: '#10b981'
  }]
})

// Chart options
const pieChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      enabled: true
    }
  }
}

const lineChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#e5e7eb',
        drawBorder: false
      },
      ticks: {
        color: '#666'
      }
    },
    x: {
      grid: {
        color: '#e5e7eb',
        drawBorder: false
      },
      ticks: {
        color: '#666'
      }
    }
  }
}

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#e5e7eb',
        drawBorder: false
      },
      ticks: {
        color: '#666'
      }
    },
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#666'
      }
    }
  }
}

// Branch Status Tab Data
const myReservations = ref({
  total: 9,
  arrivalMsg: '이민지 고객님(2341) 도착',
  scheduled: 8,
  completed: 1,
  noShow: 1,
  noShowRate: 11.1
})

const branchReservations = ref({
  total: 45,
  scheduled: 32,
  completed: 31,
  noShow: 4,
  noShowRate: 6.0
})

const detailTab = ref('my')
const simplifiedView = ref(false)

const businessTypes = [
  { name: '일반창구', color: '#FFE2E2' },
  { name: '기업창구', color: '#F3E8FF' },
  { name: '개인대출', color: '#DBEAFE' },
  { name: '신규/해지/상담', color: '#CEFAFE' },
  { name: '선박금융', color: '#D0FAE5' },
  { name: '입금/출금/송금', color: '#FEF3C6' },
  { name: '기업대출', color: '#F3F4F6' },
  { name: '종합상담창구', color: '#CBFBF1' }
]

const counselors = ref([
  { id: 'KM', name: '김미영', position: '선임상담사', initials: 'KM' },
  { id: 'LJ', name: '이준호', position: '상담사', initials: 'LJ' },
  { id: 'PS', name: '박서연', position: '선임상담사', initials: 'PS' },
  { id: 'CD', name: '최동훈', position: '상담사', initials: 'CD' },
  { id: 'JH', name: '정하은', position: '상담사', initials: 'JH' },
  { id: 'KM2', name: '강민수', position: '선임상담사', initials: 'KM' }
])

const counselorBookingsData = ref({
  'KM': {
    '10:00': [
      { id: 'c1', name: '김철수', number: '2101', status: '상담종료', statusClass: 'status-completed', type: '개인대출', colorClass: 'color-blue' }
    ],
    '13:00': [
      { id: 'c2', name: '이영희', number: '2103', status: '도착확인', statusClass: 'status-arrival', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ]
  },
  'LJ': {
    '10:00': [
      { id: 'c3', name: '강지우', number: '2201', status: '상담종료', statusClass: 'status-completed', type: '일반창구', colorClass: 'color-red' }
    ],
    '14:00': [
      { id: 'c4', name: '김민지', number: '2204', status: '방문대기', statusClass: 'status-waiting', type: '개인대출', colorClass: 'color-blue' }
    ],
    '15:00': [
      { id: 'c5', name: '윤서연', number: '2205', status: '방문대기', statusClass: 'status-waiting', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ]
  },
  'PS': {
    '11:00': [
      { id: 'c6', name: '이하늘', number: '2302', status: '상담종료', statusClass: 'status-completed', type: '입금/출금/송금', colorClass: 'color-yellow' }
    ],
    '14:00': [
      { id: 'c7', name: '정예슬', number: '2304', status: '방문대기', statusClass: 'status-waiting', type: '일반창구', colorClass: 'color-red' }
    ]
  },
  'CD': {
    '10:00': [
      { id: 'c8', name: '장서윤', number: '2401', status: '상담종료', statusClass: 'status-completed', type: '입금/출금/송금', colorClass: 'color-yellow' }
    ],
    '13:00': [
      { id: 'c9', name: '오현우', number: '2402', status: '도착확인', statusClass: 'status-arrival', type: '개인대출', colorClass: 'color-blue' }
    ],
    '15:00': [
      { id: 'c10', name: '한예슬', number: '2404', status: '방문대기', statusClass: 'status-waiting', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ]
  },
  'JH': {
    '10:00': [
      { id: 'c11', name: '류진아', number: '2501', status: '상담종료', statusClass: 'status-completed', type: '개인대출', colorClass: 'color-blue' }
    ],
    '13:00': [
      { id: 'c12', name: '임나연', number: '2504', status: '도착확인', statusClass: 'status-arrival', type: '입금/출금/송금', colorClass: 'color-yellow' }
    ]
  },
  'KM2': {
    '11:00': [
      { id: 'c13', name: '차은우', number: '2602', status: '상담종료', statusClass: 'status-completed', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ],
    '14:00': [
      { id: 'c14', name: '김고은', number: '2604', status: '방문대기', statusClass: 'status-waiting', type: '개인대출', colorClass: 'color-blue' }
    ]
  }
})

const getCounselorBooking = (counselorId, time) => {
  return counselorBookingsData.value[counselorId]?.[time] || []
}

const currentDateDisplay = computed(() => {
  const date = new Date()
  const days = ['일', '월', '화', '수', '목', '금', '토']
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const dayName = days[date.getDay()]
  return `${year}년 ${month}월 ${day}일 (${dayName})`
})

const timeSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00']

const displayedCounselors = computed(() => {
  return simplifiedView.value ? counselors.value.slice(0, 1) : counselors.value
})

const scheduleDays = ref([
  { date: '2025-11-06', displayDate: '6 (목)', count: 1 },
  { date: '2025-11-07', displayDate: '7 (금)', count: 3 },
  { date: '2025-11-10', displayDate: '10 (월)', count: 4 },
  { date: '2025-11-11', displayDate: '11 (화)', count: 3 },
  { date: '2025-11-12', displayDate: '12 (수)', count: 2 }
])

const bookingsData = ref({
  '2025-11-06': {
    '10:00': [
      { id: 1, name: '공유', number: '101', status: '도착확인', statusClass: 'status-arrival', type: '기업창구', colorClass: 'color-purple' }
    ]
  },
  '2025-11-07': {
    '10:00': [
      { id: 2, name: '박보영', number: '202', status: '방문대기', statusClass: 'status-waiting', type: '입금/출금/송금', colorClass: 'color-yellow' }
    ],
    '11:00': [
      { id: 3, name: '정유미', number: '201', status: '도착확인', statusClass: 'status-arrival', type: '기업대출', colorClass: 'color-gray' }
    ],
    '15:00': [
      { id: 4, name: '이병헌', number: '203', status: '방문대기', statusClass: 'status-waiting', type: '개인대출', colorClass: 'color-blue' }
    ]
  },
  '2025-11-10': {
    '11:00': [
      { id: 5, name: '송혜교', number: '304', status: '도착확인', statusClass: 'status-arrival', type: '기업대출', colorClass: 'color-gray' }
    ],
    '12:00': [
      { id: 6, name: '공유', number: '302', status: '방문대기', statusClass: 'status-waiting', type: '개인대출', colorClass: 'color-blue' }
    ],
    '13:00': [
      { id: 7, name: '김태희', number: '303', status: '도착확인', statusClass: 'status-arrival', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ],
    '15:00': [
      { id: 8, name: '손예진', number: '301', status: '도착확인', statusClass: 'status-arrival', type: '일반창구', colorClass: 'color-red' }
    ]
  },
  '2025-11-11': {
    '10:00': [
      { id: 9, name: '하정우', number: '402', status: '방문대기', statusClass: 'status-waiting', type: '입금/출금/송금', colorClass: 'color-yellow' }
    ],
    '12:00': [
      { id: 10, name: '이병헌', number: '403', status: '도착확인', statusClass: 'status-arrival', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ],
    '15:00': [
      { id: 11, name: '정유미', number: '401', status: '도착확인', statusClass: 'status-arrival', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ]
  },
  '2025-11-12': {
    '12:00': [
      { id: 12, name: '이병헌', number: '502', status: '상담종료', statusClass: 'status-completed', type: '신규/해지/상담', colorClass: 'color-cyan' }
    ],
    '14:00': [
      { id: 13, name: '최우식', number: '501', status: '방문대기', statusClass: 'status-waiting', type: '선박금융', colorClass: 'color-green' }
    ]
  }
})

const getBookingsForDayTime = (date, time) => {
  return bookingsData.value[date]?.[time] || []
}

const refreshBranchData = () => {
  // 나의 예약 랜덤 갱신
  myReservations.value = {
    total: Math.floor(Math.random() * 15) + 5,
    arrivalMsg: `${['김철수', '이영희', '박지민', '최서연', '정민호'][Math.floor(Math.random() * 5)]} 고객님(${Math.floor(Math.random() * 9000) + 1000}) 도착`,
    scheduled: Math.floor(Math.random() * 12) + 3,
    completed: Math.floor(Math.random() * 5) + 1,
    noShow: Math.floor(Math.random() * 3) + 1,
    noShowRate: (Math.random() * 15 + 5).toFixed(1)
  }

  // 영업점 예약 랜덤 갱신
  branchReservations.value = {
    total: Math.floor(Math.random() * 30) + 30,
    scheduled: Math.floor(Math.random() * 20) + 20,
    completed: Math.floor(Math.random() * 20) + 20,
    noShow: Math.floor(Math.random() * 8) + 2,
    noShowRate: (Math.random() * 10 + 3).toFixed(1)
  }

  // 예약 현황 상세 데이터 랜덤 갱신
  const names = ['김철수', '이영희', '박지민', '최서연', '정민호', '송혜교', '공유', '이병헌', '정유미', '박보영', '하정우', '김태희', '손예진', '최우식']
  const statuses = [
    { text: '도착확인', class: 'status-arrival' },
    { text: '방문대기', class: 'status-waiting' },
    { text: '상담종료', class: 'status-completed' }
  ]
  const types = [
    { type: '일반창구', color: 'color-red' },
    { type: '기업창구', color: 'color-purple' },
    { type: '개인대출', color: 'color-blue' },
    { type: '신규/해지/상담', color: 'color-cyan' },
    { type: '선박금융', color: 'color-green' },
    { type: '입금/출금/송금', color: 'color-yellow' },
    { type: '기업대출', color: 'color-gray' },
    { type: '종합상담창구', color: 'color-teal' }
  ]

  // 날짜별 예약 데이터 랜덤 생성
  const newBookingsData = {}
  scheduleDays.value.forEach(day => {
    newBookingsData[day.date] = {}
    const bookingCount = Math.floor(Math.random() * 3) + 1
    let usedTimes = []
    
    for (let i = 0; i < bookingCount; i++) {
      const availableTimes = timeSlots.filter(t => !usedTimes.includes(t))
      if (availableTimes.length === 0) break
      
      const time = availableTimes[Math.floor(Math.random() * availableTimes.length)]
      usedTimes.push(time)
      
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const typeInfo = types[Math.floor(Math.random() * types.length)]
      
      newBookingsData[day.date][time] = [{
        id: Math.random(),
        name: names[Math.floor(Math.random() * names.length)],
        number: Math.floor(Math.random() * 900) + 100,
        status: status.text,
        statusClass: status.class,
        type: typeInfo.type,
        colorClass: typeInfo.color
      }]
    }
    
    day.count = bookingCount
  })
  bookingsData.value = newBookingsData

  // 상담사별 예약 데이터 랜덤 생성
  const newCounselorBookingsData = {}
  counselors.value.forEach(counselor => {
    newCounselorBookingsData[counselor.id] = {}
    const bookingCount = Math.floor(Math.random() * 3) + 1
    let usedTimes = []
    
    for (let i = 0; i < bookingCount; i++) {
      const availableTimes = timeSlots.filter(t => !usedTimes.includes(t))
      if (availableTimes.length === 0) break
      
      const time = availableTimes[Math.floor(Math.random() * availableTimes.length)]
      usedTimes.push(time)
      
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const typeInfo = types[Math.floor(Math.random() * types.length)]
      
      newCounselorBookingsData[counselor.id][time] = [{
        id: Math.random(),
        name: names[Math.floor(Math.random() * names.length)],
        number: Math.floor(Math.random() * 900) + 100,
        status: status.text,
        statusClass: status.class,
        type: typeInfo.type,
        colorClass: typeInfo.color
      }]
    }
  })
  counselorBookingsData.value = newCounselorBookingsData
}

onMounted(() => {
  if (!isAdmin.value) {
    // 영업점관리자의 경우 범내골지점으로 고정
    selectedBranch.value = '범내골지점'
  }
  setPeriod(180) // 기본 6개월
})
</script>

<style scoped>
.dashboard-container {
  padding: 24px 32px;
  margin-left: 80px;
  min-height: calc(100vh - 73px);
  background: #F8F9FA;
  max-width: 1600px;
  margin-right: auto;
}

/* Tab Navigation */
.tab-navigation {
  display: flex;
  gap: 0;
  margin-bottom: 24px;
}

.tab-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 24px;
  background: #FFFFFF;
  border: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-button:first-child {
  border-radius: 6px 0 0 6px;
}

.tab-button:last-child {
  border-radius: 0 6px 6px 0;
  margin-left: -1px;
}

.tab-button.active {
  background: #C8102E;
  border-color: #C8102E;
  color: #FFFFFF;
  z-index: 1;
  position: relative;
}

.tab-button svg {
  color: currentColor;
}

/* Filter Card */
.filter-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 16px 24px;
  margin-bottom: 24px;
}

.filter-row {
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-group.flex-1 {
  flex: 1;
}

.filter-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #4A5565;
}

.filter-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #F8F9FA;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-dropdown:hover {
  background: #FFFFFF;
}

.sort-buttons {
  display: flex;
}

.sort-btn {
  padding: 8px 12px;
  background: #FFFFFF;
  border: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.sort-btn:first-child {
  border-radius: 6px 0 0 6px;
}

.sort-btn:last-child {
  border-radius: 0 6px 6px 0;
  margin-left: -1px;
}

.sort-btn.active {
  background: #C8102E;
  border-color: #C8102E;
  color: #FFFFFF;
  z-index: 1;
  position: relative;
}

.filter-divider {
  width: 1px;
  height: 40px;
  background: #E5E7EB;
  align-self: flex-end;
}

.date-picker-wrapper {
  position: relative;
}

.date-picker {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #F8F9FA;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.date-picker:hover {
  background: #FFFFFF;
}

.date-picker-popup {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  z-index: 100;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.date-separator {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #99A1AF;
}

.period-buttons {
  display: flex;
}

.period-btn {
  padding: 8px 12px;
  background: #FFFFFF;
  border: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.period-btn:first-child {
  border-radius: 6px 0 0 6px;
}

.period-btn:not(:first-child):not(:last-child) {
  margin-left: -1px;
}

.period-btn:last-child {
  border-radius: 0 6px 6px 0;
  margin-left: -1px;
}

.period-btn.active {
  background: #C8102E;
  border-color: #C8102E;
  color: #FFFFFF;
  z-index: 1;
  position: relative;
}

.refresh-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #F8F9FA;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.refresh-button:hover {
  background: #FFFFFF;
}

/* Branch Display (for non-admin) */
.branch-display {
  display: flex;
  align-items: center;
  height: 36px;
}

.branch-name {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #101828;
}

/* Branch Dropdown Overlay */
.branch-dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.branch-dropdown-content {
  background: white;
  border-radius: 8px;
  width: 400px;
  max-height: 500px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.branch-search-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.branch-search-wrapper svg {
  width: 16px;
  height: 16px;
  color: #9ca3af;
  flex-shrink: 0;
}

.branch-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #101828;
  padding: 6px 0;
}

.branch-search-input::placeholder {
  color: #9ca3af;
}

.branch-list {
  max-height: 400px;
  overflow-y: auto;
  padding: 4px;
}

.branch-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 14px;
  color: #101828;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.15s;
}

.branch-item:hover {
  background: #f3f4f6;
}

.branch-item.selected {
  background: #f3f4f6;
}

.branch-item .check-icon {
  width: 16px;
  height: 16px;
  color: #101828;
  opacity: 0;
  transition: opacity 0.15s;
}

.branch-item .check-icon.visible {
  opacity: 1;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.stat-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 24px;
}

.stat-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.stat-text {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #4A5565;
}

.stat-value {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 30px;
  font-weight: 400;
  line-height: 1.2;
  color: #101828;
}

.stat-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

/* Charts */
.charts-row {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}

.chart-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 24px;
  flex: 1;
}

.chart-card.flex-1 {
  flex: 1;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.chart-title {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #1A1A1A;
  margin: 0;
}

.chart-filters {
  display: flex;
}

.filter-btn {
  padding: 6px 12px;
  background: #FFFFFF;
  border: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:first-child {
  border-radius: 6px 0 0 6px;
}

.filter-btn:not(:first-child):not(:last-child) {
  margin-left: -1px;
}

.filter-btn:last-child {
  border-radius: 0 6px 6px 0;
  margin-left: -1px;
}

.filter-btn.active {
  background: #C8102E;
  border-color: #C8102E;
  color: #FFFFFF;
  z-index: 1;
  position: relative;
}

.chart-content {
  position: relative;
}

.chart-content.pie-layout {
  display: flex;
  align-items: center;
  gap: 24px;
}

.pie-chart-container {
  width: 240px;
  height: 240px;
  flex-shrink: 0;
}

.chart-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  flex-shrink: 0;
}

.legend-text {
  flex: 1;
}

.legend-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #101828;
  margin-bottom: 4px;
}

.legend-value {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #6A7282;
}

/* Kiosk Status */
.kiosk-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.kiosk-stat {
  flex: 1;
  padding: 24px;
  border-radius: 8px;
  text-align: center;
  transition: all 0.3s ease;
}

.kiosk-stat-total {
  background: #F9FAFB;
}

.kiosk-stat-normal {
  background: #F0FDF4;
}

.kiosk-stat-normal .kiosk-value {
  color: #00A63E;
}

.kiosk-stat-error {
  background: #FEF2F2;
  position: relative;
}

.kiosk-stat-error .kiosk-value {
  color: #E7000B;
}

@keyframes ring-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(231, 0, 11, 0.4);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(231, 0, 11, 0);
  }
}

.animate-ring-pulse {
  animation: ring-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.kiosk-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #6A7282;
  margin-bottom: 8px;
}

.kiosk-value {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #101828;
}

.kiosk-alerts {
  background: #FFF7ED;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 16px;
}

.alert-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
}

.alert-item:not(:last-child) {
  border-bottom: 1px solid #FED7AA;
}

.alert-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 13px;
  color: #9A3412;
}

.kiosk-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 16px;
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 13px;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #F5F5F5;
  border-color: #C8102E;
  color: #C8102E;
}

.action-btn svg {
  width: 16px;
  height: 16px;
}

/* Branch Status Tab Styles */
.branch-stats-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-bottom: 16px;
}

.branch-stat-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
}

.branch-stat-content {
  padding: 24px;
}

.branch-stat-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.branch-stat-title-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.branch-stat-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #4A5565;
  font-weight: 400;
}

.branch-stat-count-group {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.branch-stat-count {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 30px;
  font-weight: 400;
  color: #101828;
  line-height: 1.2;
}

.arrival-badge {
  display: inline-block;
  padding: 4px 8px;
  background: #FB2C36;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #FFFFFF;
}

.branch-stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.branch-stat-icon.blue-icon {
  background: #EFF6FF;
}

.branch-stat-icon.blue-icon svg {
  stroke: #155DFC;
}

.branch-stat-icon.green-icon {
  background: #F0FDF4;
}

.branch-stat-icon.green-icon svg {
  stroke: #00A63E;
}

.branch-stat-divider {
  height: 1px;
  background: #F3F4F6;
  margin-bottom: 17px;
}

.branch-stat-details {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px 0;
}

.branch-stat-detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #4A5565;
  font-weight: 400;
}

.detail-value {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 20px;
  font-weight: 400;
  color: #101828;
  line-height: 1.4;
}

/* Reservation Detail Card */
.reservation-detail-card {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 24px;
  position: relative;
}

.reservation-detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.reservation-detail-title {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #1A1A1A;
  line-height: 1;
}

.reservation-tab-buttons {
  display: flex;
  border-radius: 6px;
  overflow: hidden;
}

.reservation-tab-btn {
  padding: 8px 12px;
  background: #FFFFFF;
  border: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.reservation-tab-btn:first-child {
  border-radius: 6px 0 0 6px;
}

.reservation-tab-btn:last-child {
  border-radius: 0 6px 6px 0;
  margin-left: -1px;
}

.reservation-tab-btn.active {
  background: #C8102E;
  border-color: #C8102E;
  color: white;
  z-index: 1;
  position: relative;
}

.reservation-detail-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #E5E7EB;
  margin-bottom: 12px;
}

.business-type-legend {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.legend-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-tag .legend-dot {
  background: currentColor;
}

.legend-tag[style*="FFE2E2"] .legend-dot { background: #FFE2E2; }
.legend-tag[style*="F3E8FF"] .legend-dot { background: #F3E8FF; }
.legend-tag[style*="DBEAFE"] .legend-dot { background: #DBEAFE; }
.legend-tag[style*="CEFAFE"] .legend-dot { background: #CEFAFE; }
.legend-tag[style*="D0FAE5"] .legend-dot { background: #D0FAE5; }
.legend-tag[style*="FEF3C6"] .legend-dot { background: #FEF3C6; }
.legend-tag[style*="F3F4F6"] .legend-dot { background: #F3F4F6; }
.legend-tag[style*="CBFBF1"] .legend-dot { background: #CBFBF1; }

.legend-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #364153;
  font-weight: 400;
}

.current-date-display {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #101828;
  font-weight: 400;
}

/* Schedule Grid */
.schedule-grid-wrapper {
  margin-bottom: 20px;
}

.schedule-grid {
  display: flex;
  flex-direction: column;
}

.schedule-header-row {
  display: grid;
  grid-template-columns: 120px repeat(6, 1fr);
  border-bottom: 1px solid #D1D5DC;
}

.schedule-header-cell {
  padding: 8px 12px;
  text-align: center;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #6A7282;
  border-right: 1px solid #E5E7EB;
}

.schedule-header-cell:last-child {
  border-right: none;
}

.schedule-header-cell.time-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 12px;
  background: transparent;
}

.schedule-day-row {
  display: grid;
  grid-template-columns: 120px repeat(6, 1fr);
  border-bottom: 1px solid #E5E7EB;
}

.schedule-day-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background: #EFF6FF;
  border-right: 1px solid #D1D5DC;
}

.day-date-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #101828;
  text-align: center;
  line-height: 1.33;
}

.day-count-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #4A5565;
  text-align: center;
  line-height: 1.33;
}

.schedule-time-cell {
  padding: 8px 9px 0;
  border-right: 1px solid #E5E7EB;
  min-height: 76px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.schedule-time-cell:last-child {
  border-right: none;
}

.booking-card {
  padding: 12px 12px 0 16px;
  border-radius: 8px;
  min-height: 60px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.booking-card.color-red {
  background: #FEF2F2;
  border-left: 4px solid #E7000B;
}

.booking-card.color-purple {
  background: #FAF5FF;
  border-left: 4px solid #9810FA;
}

.booking-card.color-blue {
  background: #EFF6FF;
  border-left: 4px solid #155DFC;
}

.booking-card.color-gray {
  background: #F9FAFB;
  border-left: 4px solid #4A5565;
}

.booking-card.color-yellow {
  background: #FFFBEB;
  border-left: 4px solid #E17100;
}

.booking-card.color-cyan {
  background: #ECFEFF;
  border-left: 4px solid #0092B8;
}

.booking-card.color-green {
  background: #ECFDF5;
  border-left: 4px solid #009966;
}

.booking-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.booking-name-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.booking-name {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #101828;
  line-height: 1.33;
}

.booking-number {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #99A1AF;
  line-height: 1.33;
}

.booking-status {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.25;
  padding: 0;
}

.booking-status.status-arrival {
  color: #E7000B;
}

.booking-status.status-waiting {
  color: #155DFC;
}

.booking-status.status-completed {
  color: #00A63E;
}

.booking-type {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #4A5565;
  line-height: 1.33;
}

.empty-slot {
  text-align: center;
  padding: 30px 0 0;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  color: #99A1AF;
}

.simplified-view-btn {
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 17px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 9999px;
  box-shadow: 0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1);
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #4A5565;
  cursor: pointer;
  transition: all 0.2s;
}

.simplified-view-btn:hover {
  background: #F9FAFB;
  border-color: #C8102E;
}

.simplified-view-btn svg {
  stroke: #4A5565;
}

/* Counselor Schedule Grid (Branch View) */
.counselor-schedule-wrapper {
  width: 100%;
  overflow-x: auto;
}

.counselor-schedule-grid {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 1550px;
}

.counselor-header-row {
  display: grid;
  grid-template-columns: 120px repeat(6, 1fr);
  border-bottom: 1px solid #E5E7EB;
}

.counselor-header-cell {
  padding: 8px 12px;
  text-align: center;
  border-right: 1px solid #D1D5DC;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #364153;
}

.counselor-header-cell:last-child {
  border-right: none;
}

.counselor-header-cell.time-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-left: 12px;
  text-align: left;
  color: #6A7282;
}

.counselor-row {
  display: grid;
  grid-template-columns: 120px repeat(6, 1fr);
  border-bottom: 1px solid #E5E7EB;
  min-height: 76px;
}

.counselor-info-cell {
  display: flex;
  align-items: center;
  justify-content: start;
  gap: 6px;
  padding: 22px 12px;
  border-right: 1px solid #D1D5DC;
  background: #EFF6FF;
}

.counselor-details {
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: start;
  gap: 0;
}

.counselor-name {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #101828;
  margin: 0;
  line-height: 1.33;
}

.counselor-position {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #6A7282;
  margin: 0;
  line-height: 1.33;
}

.counselor-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #E5E7EB;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-initials {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #364153;
}

.counselor-time-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border-right: 1px solid #E5E7EB;
  align-items: stretch;
}

.counselor-time-cell:last-child {
  border-right: none;
}

.counselor-booking-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 12px 12px 16px;
  background: #FFFFFF;
  border-radius: 8px;
  min-height: 60px;
}

.counselor-booking-card.color-red {
  border-left: 4px solid #E7000B;
  background: #FEF2F2;
}

.counselor-booking-card.color-purple {
  border-left: 4px solid #9333EA;
  background: #FAF5FF;
}

.counselor-booking-card.color-blue {
  border-left: 4px solid #155DFC;
  background: #EFF6FF;
}

.counselor-booking-card.color-cyan {
  border-left: 4px solid #0092B8;
  background: #ECFEFF;
}

.counselor-booking-card.color-green {
  border-left: 4px solid #00A63E;
  background: #F0FDF4;
}

.counselor-booking-card.color-yellow {
  border-left: 4px solid #E17100;
  background: #FFFBEB;
}

.counselor-booking-card.color-gray {
  border-left: 4px solid #6A7282;
  background: #F3F4F6;
}

.counselor-booking-card.color-teal {
  border-left: 4px solid #14B8A6;
  background: #F0FDFA;
}

.kiosk-label {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #4A5565;
  margin-bottom: 8px;
}

.kiosk-value {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 24px;
  font-weight: 400;
  color: #101828;
}

.kiosk-alerts {
  background: #FFFBEB;
  border: 1px solid #FEE685;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.alert-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
}

.alert-item:last-child {
  margin-bottom: 0;
}

.alert-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  color: #BB4D00;
  flex: 1;
}

.kiosk-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: #F8F9FA;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #1A1A1A;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #FFFFFF;
}

/* Branch Tabs */
.branch-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.branch-tab {
  padding: 12px 24px;
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #4A5565;
  cursor: pointer;
  transition: all 0.2s;
}

.branch-tab.active {
  background: #C8102E;
  border-color: #C8102E;
  color: #FFFFFF;
}

.branch-content {
  background: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  padding: 48px;
  text-align: center;
}

.placeholder-text {
  font-family: 'Spoqa Han Sans Neo', sans-serif;
  font-size: 16px;
  color: #99A1AF;
}

/* Datepicker Custom Styles */
:deep(.dp__menu_wrapper) {
  position: relative;
  left: -50%;
}

.date-picker-group {
  width: 100%;
  max-width: 112px;
}

:deep(.dp--clear-btn) {
  display: none !important;
}

</style>

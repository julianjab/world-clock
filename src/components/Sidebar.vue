<template>
  <!-- Mobile: Bottom Navigation -->
  <nav class="mobile-nav">
    <button
      v-for="item in mainMenuItems"
      :key="item.id"
      class="mobile-nav-item"
      :class="{ 'active': activeItem === item.id }"
      @click="$emit('select', item.id)"
    >
      <span class="mobile-nav-icon">{{ item.icon }}</span>
      <span class="mobile-nav-label">{{ item.label }}</span>
    </button>
  </nav>

  <!-- Desktop: Sidebar -->
  <aside class="sidebar" :class="{ 'collapsed': isCollapsed }">
    <div class="sidebar-header">
      <h2 v-if="!isCollapsed">Menú</h2>
      <button class="toggle-btn" @click="$emit('toggle')">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>

    <nav class="sidebar-nav">
      <button
        v-for="item in menuItems"
        :key="item.id"
        class="nav-item"
        :class="{ 'active': activeItem === item.id }"
        @click="$emit('select', item.id)"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span v-if="!isCollapsed" class="nav-label">{{ item.label }}</span>
      </button>
    </nav>

    <div class="sidebar-footer" v-if="!isCollapsed">
      <p class="version">v1.0.0</p>
    </div>
  </aside>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    isCollapsed: {
      type: Boolean,
      default: false
    },
    activeItem: {
      type: String,
      default: 'clocks'
    }
  },
  emits: ['toggle', 'select'],
  data() {
    return {
      menuItems: [
        { id: 'clocks', label: 'Relojes', icon: '🕐' },
        { id: 'converter', label: 'Convertidor', icon: '🔄' },
        { id: 'alarms', label: 'Alarmas', icon: '⏰' },
        { id: 'stopwatch', label: 'Cronómetro', icon: '⏱️' },
        { id: 'settings', label: 'Ajustes', icon: '⚙️' }
      ]
    }
  },
  computed: {
    mainMenuItems() {
      return this.menuItems.slice(0, 4)
    }
  }
}
</script>

<style scoped>
/* ===================
   MOBILE FIRST
   =================== */

/* Mobile Bottom Navigation */
.mobile-nav {
  display: flex;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  padding: 8px 0;
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  z-index: 100;
}

.mobile-nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
}

.mobile-nav-item.active {
  color: #3b82f6;
}

.mobile-nav-icon {
  font-size: 1.25rem;
}

.mobile-nav-label {
  font-size: 0.65rem;
  font-weight: 500;
  color: #6b7280;
}

.mobile-nav-item.active .mobile-nav-label {
  color: #3b82f6;
}

/* Desktop Sidebar - Hidden on mobile */
.sidebar {
  display: none;
}

/* ===================
   TABLET AND UP (768px+)
   =================== */
@media (min-width: 768px) {
  .mobile-nav {
    display: none;
  }

  .sidebar {
    display: flex;
    width: 220px;
    min-width: 220px;
    background: #ffffff;
    border-right: 1px solid #e5e7eb;
    flex-direction: column;
    transition: all 0.3s ease;
    height: 100vh;
    position: sticky;
    top: 0;
  }

  .sidebar.collapsed {
    width: 64px;
    min-width: 64px;
  }

  .sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 16px;
    border-bottom: 1px solid #e5e7eb;
  }

  .sidebar-header h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
  }

  .toggle-btn {
    background: none;
    border: none;
    padding: 8px;
    cursor: pointer;
    color: #6b7280;
    border-radius: 8px;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .toggle-btn:hover {
    background: #f3f4f6;
    color: #1f2937;
  }

  .sidebar-nav {
    flex: 1;
    padding: 12px 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: none;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    width: 100%;
  }

  .nav-item:hover {
    background: #f3f4f6;
  }

  .nav-item.active {
    background: #eff6ff;
    color: #3b82f6;
  }

  .nav-icon {
    font-size: 1.25rem;
  }

  .nav-label {
    font-size: 0.9rem;
    font-weight: 500;
    color: #374151;
  }

  .nav-item.active .nav-label {
    color: #3b82f6;
  }

  .sidebar-footer {
    padding: 16px;
    border-top: 1px solid #e5e7eb;
  }

  .version {
    margin: 0;
    font-size: 0.75rem;
    color: #9ca3af;
    text-align: center;
  }

  .collapsed .sidebar-header {
    justify-content: center;
    padding: 20px 12px;
  }

  .collapsed .nav-item {
    justify-content: center;
    padding: 12px;
  }

  .collapsed .nav-icon {
    margin: 0;
  }
}
</style>

<template>
  <div class="app">
    <Sidebar
      :isCollapsed="sidebarCollapsed"
      :activeItem="activeSection"
      @toggle="sidebarCollapsed = !sidebarCollapsed"
      @select="activeSection = $event"
    />

    <main class="main-content">
      <!-- Relojes -->
      <div v-if="activeSection === 'clocks'" class="clocks-section">
        <header class="header">
          <h1 class="title">Reloj Mundial</h1>
          <p class="subtitle">Hora en tiempo real</p>
        </header>

        <!-- Países fijos -->
        <section class="pinned-section">
          <h2 class="section-title">Países fijos</h2>
          <div class="clock-grid pinned-grid">
            <WorldClock
              v-for="country in pinnedCountries"
              :key="country.id"
              :country="country"
              :isPinned="true"
            />
          </div>
        </section>

        <!-- Otros países -->
        <section class="others-section">
          <div class="section-header">
            <h2 class="section-title">Otros países</h2>
            <button class="shuffle-btn" @click="shuffleCountries">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="16 3 21 3 21 8"></polyline>
                <line x1="4" y1="20" x2="21" y2="3"></line>
                <polyline points="21 16 21 21 16 21"></polyline>
                <line x1="15" y1="15" x2="21" y2="21"></line>
                <line x1="4" y1="4" x2="9" y2="9"></line>
              </svg>
              <span class="btn-text">Cambiar</span>
            </button>
          </div>
          <div class="clock-grid">
            <WorldClock
              v-for="country in otherCountries"
              :key="country.id"
              :country="country"
            />
          </div>
        </section>
      </div>

      <!-- Convertidor -->
      <div v-else-if="activeSection === 'converter'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">🔄</span>
          <h2>Convertidor</h2>
          <p>Próximamente podrás convertir horas entre zonas horarias.</p>
        </div>
      </div>

      <!-- Alarmas -->
      <div v-else-if="activeSection === 'alarms'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⏰</span>
          <h2>Alarmas</h2>
          <p>Próximamente podrás configurar alarmas.</p>
        </div>
      </div>

      <!-- Cronómetro -->
      <div v-else-if="activeSection === 'stopwatch'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⏱️</span>
          <h2>Cronómetro</h2>
          <p>Próximamente tendrás un cronómetro.</p>
        </div>
      </div>

      <!-- Ajustes -->
      <div v-else-if="activeSection === 'settings'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⚙️</span>
          <h2>Ajustes</h2>
          <p>Próximamente podrás personalizar la app.</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import WorldClock from './components/WorldClock.vue'
import Sidebar from './components/Sidebar.vue'

const allCountries = [
  { id: 1, name: 'España', flag: '🇪🇸', timezone: 'Europe/Madrid', utcOffset: 'UTC+1' },
  { id: 2, name: 'Japón', flag: '🇯🇵', timezone: 'Asia/Tokyo', utcOffset: 'UTC+9' },
  { id: 3, name: 'Reino Unido', flag: '🇬🇧', timezone: 'Europe/London', utcOffset: 'UTC+0' },
  { id: 4, name: 'Australia', flag: '🇦🇺', timezone: 'Australia/Sydney', utcOffset: 'UTC+11' },
  { id: 5, name: 'Brasil', flag: '🇧🇷', timezone: 'America/Sao_Paulo', utcOffset: 'UTC-3' },
  { id: 6, name: 'India', flag: '🇮🇳', timezone: 'Asia/Kolkata', utcOffset: 'UTC+5:30' },
  { id: 7, name: 'México', flag: '🇲🇽', timezone: 'America/Mexico_City', utcOffset: 'UTC-6' },
  { id: 8, name: 'Alemania', flag: '🇩🇪', timezone: 'Europe/Berlin', utcOffset: 'UTC+1' },
  { id: 9, name: 'China', flag: '🇨🇳', timezone: 'Asia/Shanghai', utcOffset: 'UTC+8' },
  { id: 10, name: 'Francia', flag: '🇫🇷', timezone: 'Europe/Paris', utcOffset: 'UTC+1' },
  { id: 11, name: 'Argentina', flag: '🇦🇷', timezone: 'America/Argentina/Buenos_Aires', utcOffset: 'UTC-3' },
  { id: 12, name: 'Rusia', flag: '🇷🇺', timezone: 'Europe/Moscow', utcOffset: 'UTC+3' },
  { id: 13, name: 'Sudáfrica', flag: '🇿🇦', timezone: 'Africa/Johannesburg', utcOffset: 'UTC+2' },
  { id: 14, name: 'Corea del Sur', flag: '🇰🇷', timezone: 'Asia/Seoul', utcOffset: 'UTC+9' },
  { id: 15, name: 'Canadá', flag: '🇨🇦', timezone: 'America/Toronto', utcOffset: 'UTC-5' },
  { id: 16, name: 'Italia', flag: '🇮🇹', timezone: 'Europe/Rome', utcOffset: 'UTC+1' },
  { id: 17, name: 'Egipto', flag: '🇪🇬', timezone: 'Africa/Cairo', utcOffset: 'UTC+2' },
  { id: 18, name: 'Nueva Zelanda', flag: '🇳🇿', timezone: 'Pacific/Auckland', utcOffset: 'UTC+13' },
  { id: 19, name: 'Emiratos Árabes', flag: '🇦🇪', timezone: 'Asia/Dubai', utcOffset: 'UTC+4' },
  { id: 20, name: 'Tailandia', flag: '🇹🇭', timezone: 'Asia/Bangkok', utcOffset: 'UTC+7' },
  { id: 21, name: 'Portugal', flag: '🇵🇹', timezone: 'Europe/Lisbon', utcOffset: 'UTC+0' },
  { id: 22, name: 'Grecia', flag: '🇬🇷', timezone: 'Europe/Athens', utcOffset: 'UTC+2' },
  { id: 23, name: 'Chile', flag: '🇨🇱', timezone: 'America/Santiago', utcOffset: 'UTC-3' }
]

const pinnedCountriesData = [
  { id: 100, name: 'Colombia', flag: '🇨🇴', timezone: 'America/Bogota', utcOffset: 'UTC-5' },
  { id: 101, name: 'Estados Unidos', flag: '🇺🇸', timezone: 'America/New_York', utcOffset: 'UTC-5' }
]

export default {
  name: 'App',
  components: {
    WorldClock,
    Sidebar
  },
  data() {
    return {
      sidebarCollapsed: false,
      activeSection: 'clocks',
      pinnedCountries: pinnedCountriesData,
      otherCountries: []
    }
  },
  methods: {
    shuffleCountries() {
      const shuffled = [...allCountries].sort(() => Math.random() - 0.5)
      this.otherCountries = shuffled.slice(0, 6)
    }
  },
  mounted() {
    this.shuffleCountries()
  }
}
</script>

<style>
/* ===================
   RESET & BASE - MOBILE FIRST
   =================== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #f9fafb;
  color: #1f2937;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  min-height: 100vh;
  padding-bottom: 80px; /* Space for mobile bottom nav */
}

.main-content {
  padding: 20px 16px;
}

/* Header */
.header {
  margin-bottom: 24px;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 2px;
}

.subtitle {
  font-size: 0.8rem;
  color: #6b7280;
}

/* Sections */
.section-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.pinned-section {
  margin-bottom: 32px;
}

/* Clock Grid - Mobile: Single column */
.clock-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.pinned-grid {
  grid-template-columns: 1fr;
}

/* Shuffle Button */
.shuffle-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  font-size: 0.8rem;
  font-weight: 500;
  background: #ffffff;
  color: #374151;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.shuffle-btn:active {
  background: #f3f4f6;
}

.shuffle-btn svg {
  color: #6b7280;
  width: 14px;
  height: 14px;
}

.btn-text {
  display: none;
}

/* Placeholder Sections */
.placeholder-section {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
}

.placeholder-content {
  text-align: center;
  padding: 24px;
}

.placeholder-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 12px;
}

.placeholder-content h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 6px;
}

.placeholder-content p {
  font-size: 0.85rem;
  color: #6b7280;
  max-width: 250px;
  margin: 0 auto;
}

/* ===================
   SMALL PHONES (375px+)
   =================== */
@media (min-width: 375px) {
  .clock-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .pinned-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ===================
   TABLET (768px+)
   =================== */
@media (min-width: 768px) {
  .app {
    display: flex;
    padding-bottom: 0;
  }

  .main-content {
    flex: 1;
    padding: 32px 40px;
    overflow-y: auto;
  }

  .header {
    margin-bottom: 32px;
  }

  .title {
    font-size: 1.75rem;
  }

  .subtitle {
    font-size: 0.9rem;
  }

  .section-title {
    font-size: 0.85rem;
    margin-bottom: 16px;
  }

  .section-header {
    margin-bottom: 16px;
  }

  .pinned-section {
    margin-bottom: 40px;
  }

  .clock-grid {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
  }

  .pinned-grid {
    grid-template-columns: repeat(2, 1fr);
    max-width: 600px;
  }

  .shuffle-btn {
    padding: 8px 16px;
    font-size: 0.85rem;
  }

  .shuffle-btn:hover {
    background: #f9fafb;
    border-color: #d1d5db;
  }

  .shuffle-btn svg {
    width: 16px;
    height: 16px;
  }

  .btn-text {
    display: inline;
  }

  .placeholder-section {
    min-height: 60vh;
  }

  .placeholder-content {
    padding: 40px;
  }

  .placeholder-icon {
    font-size: 4rem;
    margin-bottom: 16px;
  }

  .placeholder-content h2 {
    font-size: 1.5rem;
    margin-bottom: 8px;
  }

  .placeholder-content p {
    font-size: 0.95rem;
    max-width: 300px;
  }
}

/* ===================
   LARGE DESKTOP (1200px+)
   =================== */
@media (min-width: 1200px) {
  .main-content {
    padding: 40px 60px;
  }

  .clock-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
  }

  .pinned-grid {
    max-width: 700px;
  }
}
</style>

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
              Cambiar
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
          <h2>Convertidor de zonas horarias</h2>
          <p>Próximamente podrás convertir horas entre diferentes zonas horarias.</p>
        </div>
      </div>

      <!-- Alarmas -->
      <div v-else-if="activeSection === 'alarms'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⏰</span>
          <h2>Alarmas</h2>
          <p>Próximamente podrás configurar alarmas para diferentes zonas horarias.</p>
        </div>
      </div>

      <!-- Cronómetro -->
      <div v-else-if="activeSection === 'stopwatch'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⏱️</span>
          <h2>Cronómetro</h2>
          <p>Próximamente tendrás acceso a un cronómetro con vueltas.</p>
        </div>
      </div>

      <!-- Ajustes -->
      <div v-else-if="activeSection === 'settings'" class="placeholder-section">
        <div class="placeholder-content">
          <span class="placeholder-icon">⚙️</span>
          <h2>Ajustes</h2>
          <p>Próximamente podrás personalizar la aplicación.</p>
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
      this.otherCountries = shuffled.slice(0, 8)
    }
  },
  mounted() {
    this.shuffleCountries()
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #f9fafb;
  color: #1f2937;
}

.app {
  display: flex;
  min-height: 100vh;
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
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.subtitle {
  font-size: 0.9rem;
  color: #6b7280;
}

.section-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.pinned-section {
  margin-bottom: 40px;
}

.clock-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.pinned-grid {
  grid-template-columns: repeat(2, 1fr);
  max-width: 600px;
}

.shuffle-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 500;
  background: #ffffff;
  color: #374151;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.shuffle-btn:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

.shuffle-btn svg {
  color: #6b7280;
}

/* Placeholder sections */
.placeholder-section {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
}

.placeholder-content {
  text-align: center;
  padding: 40px;
}

.placeholder-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 16px;
}

.placeholder-content h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.placeholder-content p {
  font-size: 0.95rem;
  color: #6b7280;
  max-width: 300px;
}

/* Responsive */
@media (max-width: 768px) {
  .main-content {
    padding: 24px 20px;
  }

  .pinned-grid {
    grid-template-columns: 1fr;
  }

  .clock-grid {
    grid-template-columns: 1fr;
  }
}
</style>

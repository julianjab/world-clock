<template>
  <div class="clock-card" :class="{ 'pinned': isPinned }">
    <div class="clock-header">
      <span class="flag">{{ country.flag }}</span>
      <div class="country-info">
        <h3 class="country-name">{{ country.name }}</h3>
        <span class="timezone-label">{{ country.utcOffset }}</span>
      </div>
      <span v-if="isPinned" class="pin-badge">Fijo</span>
    </div>
    <div class="clock-display">
      <span class="time">{{ formattedTime }}</span>
      <span class="date">{{ formattedDate }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WorldClock',
  props: {
    country: {
      type: Object,
      required: true
    },
    isPinned: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      currentTime: new Date()
    }
  },
  computed: {
    formattedTime() {
      return this.currentTime.toLocaleTimeString('es-ES', {
        timeZone: this.country.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      })
    },
    formattedDate() {
      return this.currentTime.toLocaleDateString('es-ES', {
        timeZone: this.country.timezone,
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      })
    }
  },
  mounted() {
    this.timer = setInterval(() => {
      this.currentTime = new Date()
    }, 1000)
  },
  beforeUnmount() {
    clearInterval(this.timer)
  }
}
</script>

<style scoped>
/* ===================
   MOBILE FIRST
   =================== */

.clock-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.clock-card.pinned {
  border-left: 3px solid #3b82f6;
  background: #f8fafc;
}

.clock-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.flag {
  font-size: 1.5rem;
}

.country-info {
  flex: 1;
  min-width: 0;
}

.country-name {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.timezone-label {
  font-size: 0.7rem;
  color: #9ca3af;
}

.pin-badge {
  font-size: 0.6rem;
  padding: 2px 6px;
  background: #3b82f6;
  color: white;
  border-radius: 8px;
  font-weight: 500;
  flex-shrink: 0;
}

.clock-display {
  text-align: center;
}

.time {
  display: block;
  font-family: 'SF Mono', 'Fira Code', ui-monospace, monospace;
  font-size: 1.875rem;
  font-weight: 600;
  color: #111827;
  letter-spacing: -1px;
}

.date {
  display: block;
  margin-top: 2px;
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: capitalize;
}

/* ===================
   TABLET (768px+)
   =================== */
@media (min-width: 768px) {
  .clock-card {
    padding: 20px;
  }

  .clock-card:hover {
    border-color: #d1d5db;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .clock-header {
    gap: 12px;
    margin-bottom: 16px;
  }

  .flag {
    font-size: 1.75rem;
  }

  .country-name {
    font-size: 0.95rem;
  }

  .timezone-label {
    font-size: 0.75rem;
  }

  .pin-badge {
    font-size: 0.65rem;
    padding: 2px 8px;
    border-radius: 10px;
  }

  .time {
    font-size: 2.25rem;
  }

  .date {
    margin-top: 4px;
    font-size: 0.8rem;
  }
}
</style>

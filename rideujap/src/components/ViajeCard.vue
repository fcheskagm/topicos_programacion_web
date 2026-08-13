<script setup lang="ts">
import type { Viaje } from '../types'

// Props tipadas directamente con la interfaz Viaje
const props = defineProps<{
  viaje: Viaje
}>()

// Eventos tipados: 'reservar' envía el id del viaje, 'verDetalle' envía el objeto completo
const emit = defineEmits<{
  (e: 'reservar', idViaje: number): void
  (e: 'verDetalle', viaje: Viaje): void
}>()

function onReservar() {
  if (props.viaje.cuposDisponibles > 0) {
    emit('reservar', props.viaje.id)
  }
}

function onVerDetalle() {
  emit('verDetalle', props.viaje)
}
</script>

<template>
  <article class="viaje-card">
    <header class="viaje-card__ruta">
      <span>{{ viaje.origen }}</span>
      <span class="flecha">→</span>
      <span>{{ viaje.destino }}</span>
    </header>

    <p class="viaje-card__hora">Hora de salida: {{ viaje.hora }}</p>

    <p
      class="viaje-card__cupos"
      :class="{ 'sin-cupos': viaje.cuposDisponibles === 0 }"
    >
      {{ viaje.cuposDisponibles > 0
        ? `${viaje.cuposDisponibles} cupo(s) disponible(s)`
        : 'Sin cupos disponibles' }}
    </p>

    <div class="viaje-card__acciones">
      <button
        type="button"
        :disabled="viaje.cuposDisponibles === 0"
        @click="onReservar"
      >
        Reservar
      </button>
      <button type="button" class="secundario" @click="onVerDetalle">
        Ver detalle
      </button>
    </div>
  </article>
</template>

<style scoped>
.viaje-card {
  border: 1px solid #d8dde3;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  max-width: 320px;
  font-family: system-ui, sans-serif;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.viaje-card__ruta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  font-size: 1.05rem;
}

.flecha {
  color: #6b7280;
}

.viaje-card__hora {
  margin: 0.5rem 0 0.25rem;
  color: #4b5563;
  font-size: 0.9rem;
}

.viaje-card__cupos {
  font-size: 0.9rem;
  color: #16a34a;
  margin-bottom: 0.75rem;
}

.viaje-card__cupos.sin-cupos {
  color: #dc2626;
}

.viaje-card__acciones {
  display: flex;
  gap: 0.5rem;
}

button {
  padding: 0.45rem 0.9rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: #2563eb;
  color: white;
  font-size: 0.9rem;
}

button:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

button.secundario {
  background: transparent;
  color: #2563eb;
  border: 1px solid #2563eb;
}
</style>

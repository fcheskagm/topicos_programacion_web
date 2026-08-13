<script setup lang="ts">
import { ref } from 'vue'
import ViajeCard from './components/ViajeCard.vue'
import type { Viaje } from './types'

const viajes = ref<Viaje[]>([
  {
    id: 1,
    origen: 'Naguanagua',
    destino: 'UJAP',
    hora: '06:45 AM',
    cuposDisponibles: 3,
  },
  {
    id: 2,
    origen: 'San Diego',
    destino: 'UJAP',
    hora: '07:10 AM',
    cuposDisponibles: 0,
  },
])

function handleReservar(idViaje: number) {
  const viaje = viajes.value.find((v) => v.id === idViaje)
  if (viaje && viaje.cuposDisponibles > 0) {
    viaje.cuposDisponibles -= 1
  }
}

function handleVerDetalle(viaje: Viaje) {
  console.log('Detalle del viaje:', viaje)
}
</script>

<template>
  <main style="display: flex; gap: 1rem; flex-wrap: wrap; padding: 2rem;">
    <ViajeCard
      v-for="viaje in viajes"
      :key="viaje.id"
      :viaje="viaje"
      @reservar="handleReservar"
      @ver-detalle="handleVerDetalle"
    />
  </main>
</template>

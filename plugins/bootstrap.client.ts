// plugins/bootstrap.client.ts
import { defineNuxtPlugin } from '#app'
import * as bootstrap from 'bootstrap'

export default defineNuxtPlugin(() => {
  // Asegurarse de que estamos en el cliente
  if (import.meta.client) {
    // Inicializar todos los componentes de Bootstrap que necesiten inicialización automática
    document
      .querySelectorAll('[data-bs-toggle="tooltip"]')
      .forEach((tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl))

    document
      .querySelectorAll('[data-bs-toggle="popover"]')
      .forEach((popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl))
  }

  return {
    provide: {
      bootstrap
    }
  }
})

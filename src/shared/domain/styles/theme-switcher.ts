/**
 * Utilidad para cambiar de tema
 *
 * Maneja el cambio entre temas claro y oscuro y persiste la preferencia del usuario.
 */

import { EThemes } from './types/themes.enum'

// Clave de almacenamiento local para la preferencia de tema
const THEME_STORAGE_KEY = 'APP-THEME-PREFERENCE-004044FF-8BEB-477D-984A-0C8DB4CE62E4'

/**
 * Inicializa el tema basado en la preferencia del usuario.
 * <br>
 * Si no hay una preferencia, se establece la preferencia del sistema.
 * @returns {void}
 */
export function initTheme(): void {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)

  if (savedTheme === EThemes.light || savedTheme === EThemes.dark) {
    setTheme(savedTheme)
  } else {
    setThemeBasedOnSystemPreference()
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (
      localStorage.getItem(THEME_STORAGE_KEY) === EThemes.system ||
      !localStorage.getItem(THEME_STORAGE_KEY)
    ) {
      setTheme(e.matches ? EThemes.dark : EThemes.light)
    }
  })
}

/**
 * Establece el tema basado en la preferencia del sistema
 * @returns {void}
 */
function setThemeBasedOnSystemPreference(): void {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  setTheme(prefersDark ? EThemes.dark : EThemes.light)
  localStorage.setItem(THEME_STORAGE_KEY, EThemes.system)
}

/**
 * Establece el tema directamente seleccionado por el usuario.
 * @param {EThemes} theme - Selecciona el tema a establecer.
 * @returns {void}
 */
export function setTheme(theme: keyof typeof EThemes): void {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

/**
 * Alterna entre los temas claro y oscuro
 * @returns {EThemes} El nuevo tema después de alternar
 */
export function toggleTheme(): keyof typeof EThemes {
  const currentTheme = document.documentElement.getAttribute('data-theme') || EThemes.light
  const newTheme = currentTheme === EThemes.light ? EThemes.dark : EThemes.light
  setTheme(newTheme)
  return newTheme
}

/**
 * Obtiene el tema actual
 * @returns {EThemes} El tema actual
 */
export function getCurrentTheme(): keyof typeof EThemes {
  return (document.documentElement.getAttribute('data-theme') ||
    EThemes.light) as keyof typeof EThemes
}

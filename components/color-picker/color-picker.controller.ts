/**
 * Controlador para el componente ColorPicker
 * 
 * Maneja la lógica de selección de colores y aplicación de temas dinámicos.
 */

export class ColorPickerController {
  private static instance: ColorPickerController
  private readonly COLOR_STORAGE_KEY = 'APP-COLOR-PREFERENCE-004044FF-8BEB-477D-984A-0C8DB4CE62E4'
  private readonly DEFAULT_COLOR = '#fc6c4c'

  private constructor() {}

  public static getInstance(): ColorPickerController {
    if (!ColorPickerController.instance) {
      ColorPickerController.instance = new ColorPickerController()
    }
    return ColorPickerController.instance
  }

  /**
   * Obtiene el color actualmente seleccionado
   * @returns {string} El color seleccionado o el color por defecto
   */
  public getCurrentColor(): string {
    const savedColor = localStorage.getItem(this.COLOR_STORAGE_KEY)
    return savedColor || this.DEFAULT_COLOR
  }

  /**
   * Guarda el color seleccionado en localStorage
   * @param {string} color - El color a guardar
   */
  public saveColor(color: string): void {
    localStorage.setItem(this.COLOR_STORAGE_KEY, color)
  }

  /**
   * Aplica el color seleccionado a las variables CSS del tema
   * @param {string} color - El color a aplicar
   */
  public applyColorToTheme(color: string): void {
    const root = document.documentElement
    
    // Aplicar el color a las variables CSS principales
    root.style.setProperty('--color-primary', color)
    root.style.setProperty('--primary', color)
    root.style.setProperty('--border-color', color)
    
    // Aplicar también a variables específicas del tema
    const currentTheme = root.getAttribute('data-theme') || 'light'
    if (currentTheme === 'light') {
      root.style.setProperty('--color-primary', color)
    } else {
      root.style.setProperty('--color-primary', color)
    }
  }

  /**
   * Inicializa el color del tema basado en la preferencia guardada
   */
  public initColor(): void {
    const savedColor = this.getCurrentColor()
    this.applyColorToTheme(savedColor)
  }

  /**
   * Resetea el color al color por defecto
   */
  public resetToDefault(): void {
    this.saveColor(this.DEFAULT_COLOR)
    this.applyColorToTheme(this.DEFAULT_COLOR)
  }

  /**
   * Obtiene todos los colores disponibles
   * @returns {Array<{value: string, name: string}>} Array de colores disponibles
   */
  public getAvailableColors(): Array<{value: string, name: string}> {
    return [
      { value: '#e11d48', name: 'Rojo' },
      { value: '#f472b6', name: 'Rosa' },
      { value: '#fb923c', name: 'Naranja' },
      { value: '#facc15', name: 'Amarillo' },
      { value: '#84cc16', name: 'Verde lima' },
      { value: '#10b981', name: 'Verde esmeralda' },
      { value: '#0ea5e9', name: 'Azul cielo' },
      { value: '#3b82f6', name: 'Azul' },
      { value: '#8b5cf6', name: 'Púrpura' },
      { value: '#a78bfa', name: 'Violeta' }
    ]
  }
}

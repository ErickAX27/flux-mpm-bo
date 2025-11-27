# ColorPicker Component

Este componente permite a los usuarios seleccionar un color personalizado para la aplicación, reemplazando el color naranja predeterminado (#fc6c4c) con el color de su elección.

## Características

- **10 colores predefinidos**: Rojo, Rosa, Naranja, Amarillo, Verde lima, Verde esmeralda, Azul cielo, Azul, Púrpura, Violeta
- **Persistencia**: El color seleccionado se guarda en localStorage
- **Integración con temas**: Funciona tanto en tema claro como oscuro
- **Animaciones suaves**: Efectos de hover y selección con transiciones CSS
- **Accesibilidad**: Soporte para navegación por teclado
- **Responsive**: Se adapta a diferentes tamaños de pantalla

## Uso

El componente se integra automáticamente en el dropdown de ajustes de la barra de navegación.

```vue
<ColorPicker @color-change="handleColorChange" />
```

## Archivos

- `color-picker.vue` - Componente principal
- `color-picker.controller.ts` - Lógica de negocio
- `color-picker.style.scss` - Estilos del componente

## Integración con el sistema de temas

El componente utiliza las funciones del `theme-switcher.ts` para:
- Aplicar el color seleccionado a las variables CSS
- Persistir la preferencia del usuario
- Inicializar el color al cargar la aplicación

## Variables CSS afectadas

- `--color-primary`
- `--primary`
- `--border-color`

Estas variables se aplican dinámicamente a todos los elementos que usan el color naranja predeterminado de la aplicación.

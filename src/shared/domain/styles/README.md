# Styles Structure

Este directorio contiene la configuración de estilos de la aplicación, utilizando SCSS con soporte para temas claro y oscuro.

## Estructura de archivos

```
styles/
├── components/             # Estilos específicos para componentes
│   ├── _buttons.scss       # Estilos para botones
│   └── _forms.scss         # Estilos para formularios
├── themes/                 # Configuración de temas
│   ├── _variables.scss     # Variables base (colores, fuentes, espaciados, etc.)
│   ├── _light.scss         # Tema claro
│   └── _dark.scss          # Tema oscuro
├── main.scss               # Archivo principal que importa todos los estilos
├── theme-switcher.ts       # Utilidad para cambiar entre temas
└── README.md               # Este archivo
```

## Uso

### Importar estilos

Para usar estos estilos en tu aplicación, importa el archivo principal:

```scss
@import '@/shared/domain/styles/main';
```

### Cambio de tema

Para implementar el cambio de tema, utiliza las funciones del archivo `theme-switcher.ts`:

```javascript
import { initTheme, toggleTheme, getCurrentTheme } from '@/shared/domain/styles/theme-switcher';

// Inicializar el tema (llamar al inicio de la aplicación)
initTheme();

// Obtener el tema actual
const currentTheme = getCurrentTheme();

// Cambiar entre tema claro y oscuro
const newTheme = toggleTheme(); // Devuelve el nuevo tema ('light' o 'dark')
```

## Personalización

Para extender o modificar los estilos:

1. Añade nuevas variables en `_variables.scss`
2. Actualiza los temas en `_light.scss` y `_dark.scss`
3. Crea nuevos archivos de componentes en la carpeta `components/`
4. Importa los nuevos archivos en `main.scss` 
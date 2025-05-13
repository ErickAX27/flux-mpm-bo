# Proyecto Nuxt con Arquitectura Hexagonal

Consulta la [documentación de Nuxt](https://nuxt.com/docs/getting-started/introduction) para obtener más información.

## Configuración

Asegúrate de instalar las dependencias:

```bash
# npm
npm install
```

## Configuración del Entorno

Es importante crear un archivo `.env` en la raíz del proyecto para configurar variables de entorno necesarias:

```
PORT=3000
# Otras variables de entorno necesarias
```

El puerto para el servidor de desarrollo se toma de este archivo. Si no se especifica, se utilizará el puerto 3000 por defecto.

## Servidor de Desarrollo

Inicia el servidor de desarrollo en `http://localhost:3000`:

```bash
# npm
npm run dev
```

## Producción

Compila la aplicación para producción:

```bash
# npm
npm run build
```

## Arquitectura del Proyecto

Este proyecto sigue un patrón de Arquitectura Hexagonal (también conocida como Puertos y Adaptadores) con la siguiente estructura:

```
src/
├── features/          # Módulos verticales (características)
│   └── [feature]/     # Ej: auth, users, todos, etc.
│       ├── domain/        # Entidades de dominio, objetos de valor, servicios de dominio
│       ├── application/   # Casos de uso, servicios de aplicación
│       └── infrastructure/ # Adaptadores, implementaciones de repositorios
│
└── shared/            # Código compartido entre características
    ├── domain/        # Lógica de dominio compartida
    ├── application/   # Servicios de aplicación compartidos
    └── infrastructure/ # Componentes de infraestructura compartidos
```

### Principios de Arquitectura

1. **Diseño Dirigido por el Dominio**: La capa de dominio contiene la lógica de negocio central y está libre de dependencias de frameworks.
2. **Inversión de Control**: Las dependencias fluyen hacia adentro, con el dominio en el centro.
3. **Separación de Responsabilidades**: Cada capa tiene una responsabilidad específica.
4. **Organización Basada en Características**: El código está organizado por características en lugar de por capas técnicas.

## Soporte Multi-idioma (i18n)

Este proyecto incluye soporte para múltiples idiomas utilizando el módulo `@nuxtjs/i18n`. La configuración actual soporta español e inglés.

### Estructura de Archivos

```
i18n/
└── locales/
    ├── es.json       # Traducciones en español
    └── en.json       # Traducciones en inglés
```

### Uso

Para utilizar las traducciones en los componentes:

```vue
<template>
  <div>
    <h1>{{ $t('welcome') }}</h1>
    <language-switcher />
  </div>
</template>
```

### Cambio de Idioma

El proyecto incluye un componente `language-switcher` que permite a los usuarios cambiar entre los idiomas disponibles. El idioma seleccionado se guarda en una cookie para mantener la preferencia del usuario entre sesiones.

### Configuración

La configuración del módulo i18n se encuentra en `nuxt.config.ts`, donde se definen:

- Idiomas disponibles
- Idioma predeterminado
- Estrategia de detección del idioma del navegador
- Configuración de cookies para persistencia

## Reglas de ESLint

Este proyecto aplica un conjunto de reglas de ESLint para mantener la calidad y consistencia del código:

### Formato y Estilo

- Comillas simples para cadenas de texto
- Sin punto y coma
- Siempre terminar archivos con una nueva línea
- Sin comas finales en objetos y arrays
- Indentación de 2 espacios

### Convenciones de Nomenclatura

- Clases, Interfaces, Tipos y Enums utilizan PascalCase
- Funciones, variables, propiedades y parámetros utilizan camelCase
- Nombres de archivos utilizan kebab-case
- Componentes Vue utilizan PascalCase para nombres de componentes

### Reglas de TypeScript

- Se requieren tipos de retorno explícitos para funciones
- No se permite el uso del tipo `any`
- No se permiten variables sin usar

### Reglas para Componentes Vue

- Etiquetas auto-cerradas para componentes
- Espaciado y saltos de línea adecuados para atributos
- El nombre del componente debe coincidir con el nombre del archivo
- Las props requeridas deben tener tipos y valores predeterminados

### Documentación

- JSDoc requerido para funciones, métodos y clases
- Se requieren descripciones, documentación de parámetros y documentación de valores de retorno

## Reglas para archivos SCSS

Este proyecto utiliza [stylelint-config-standard-scss](https://github.com/stylelint-scss/stylelint-config-standard-scss) para el linting de archivos SCSS, que extiende tanto la configuración estándar de Stylelint como la configuración recomendada para SCSS.

### Reglas Principales

- **Sintaxis SCSS**: Soporte completo para la sintaxis específica de SCSS.
- **Variables**: Patrones consistentes para nombres de variables con `$`.
- **Nesting**: Control sobre la anidación de selectores y prevención de anidación redundante.
- **At-rules**: Reglas específicas para `@mixin`, `@function`, `@if`, `@else`, `@each`, etc.
- **Comentarios**: Formato consistente para comentarios de una sola línea (`//`) y multilínea.
- **Operadores**: Reglas para espaciado y saltos de línea alrededor de operadores.
- **Imports**: Manejo adecuado de importaciones parciales y extensiones de archivo.

### Convenciones de Estilo

- Indentación de 2 espacios
- Comillas simples para cadenas de texto
- Sin punto y coma al final de las declaraciones
- Archivos terminados con una nueva línea
- Sin comas finales en objetos y arrays

## Guía para Commits

Este proyecto sigue la especificación [Conventional Commits](https://www.conventionalcommits.org/) para los mensajes de commit. Cada mensaje de commit debe estructurarse de la siguiente manera:

```
<tipo>[ámbito opcional]: <descripción>

[cuerpo opcional]

[pie(s) opcional(es)]
```

### Tipos

- **feat**: Una nueva característica
- **fix**: Corrección de un error
- **docs**: Cambios en la documentación
- **style**: Cambios que no afectan el significado del código (formato, etc.)
- **refactor**: Un cambio de código que no corrige un error ni añade una característica
- **perf**: Un cambio de código que mejora el rendimiento
- **test**: Adición de pruebas faltantes o corrección de pruebas existentes
- **build**: Cambios que afectan al sistema de construcción o dependencias externas
- **ci**: Cambios en archivos y scripts de configuración de CI
- **chore**: Otros cambios que no modifican archivos src o test

### Ejemplos

```
feat(auth): añadir funcionalidad de registro de usuario
fix(api): resolver problema con la expiración del token
docs: actualizar README con arquitectura del proyecto
```

Seguir estas convenciones asegura un historial claro del proyecto y permite la generación automática de versiones y registros de cambios.

### Validación de Commits con Husky

Este proyecto utiliza [Husky](https://typicode.github.io/husky/) para validar automáticamente los mensajes de commit y asegurar que cumplan con la especificación de Conventional Commits. Husky ejecuta hooks de Git que:

- Verifican que el formato del mensaje de commit sea correcto
- Ejecutan pruebas y linting antes de permitir el commit
- Previenen commits que no cumplan con los estándares establecidos

Esta configuración ayuda a mantener la calidad del código y la consistencia en el historial del proyecto sin depender de la disciplina manual del equipo.

Además, Husky también está configurado con un hook pre-push que:

- Valida que todas las reglas de linting se cumplan antes de permitir el push
- Ejecuta comprobaciones de calidad de código adicionales
- Asegura que solo código que cumple con los estándares del proyecto sea enviado al repositorio remoto

Esta protección adicional garantiza que el código compartido con el equipo mantenga siempre un alto nivel de calidad y adherencia a las normas establecidas.

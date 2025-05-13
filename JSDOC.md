# Guía de Documentación con JSDoc

Este proyecto utiliza JSDoc para generar documentación de API para el código base. Este documento proporciona directrices para escribir comentarios JSDoc en el proyecto.

## Configuración

JSDoc ha sido configurado para este proyecto con lo siguiente:

- La documentación se genera en el directorio `docs`
- Se utiliza un tema limpio y moderno para mejor legibilidad
- La documentación se genera para archivos `.js`, `.ts` y `.vue` en los directorios `src`, `components` y `server`

## Ejecutando la Documentación

Para generar y servir la documentación:

```bash
# Generar la documentación
npm run docs:generate

# Servir la documentación en un servidor web local
npm run docs:serve

# Servir la documentación en un servidor web local y actualizar en tiempo real
npm run docs:serve:watch
```

La documentación estará disponible en http://localhost:3000 (o en otro puerto si el 3000 está en uso).

## Escribiendo Comentarios JSDoc

### Para Clases

```typescript
/**
 * Descripción de la clase.
 * @class
 * @classdesc Una descripción más detallada de la clase.
 * @example
 * const instancia = new MiClase(parametro);
 * instancia.miMetodo();
 */
export default class MiClase {
  /**
   * Descripción del constructor.
   * @param {Tipo} nombreParametro - Descripción del parámetro.
   */
  constructor(nombreParametro) {
    // ...
  }

  /**
   * Descripción del método.
   * @param {Tipo} nombreParametro - Descripción del parámetro.
   * @returns {TipoRetorno} Descripción del valor de retorno.
   * @throws {TipoError} Cuándo ocurre un error.
   */
  miMetodo(nombreParametro) {
    // ...
  }
}
```

### Para Funciones

```typescript
/**
 * Descripción de la función.
 * @function
 * @param {Tipo} nombreParametro - Descripción del parámetro.
 * @returns {TipoRetorno} Descripción del valor de retorno.
 * @example
 * const resultado = miFuncion('ejemplo');
 * console.log(resultado);
 */
function miFuncion(nombreParametro) {
  // ...
}
```

### Para Interfaces/Tipos (TypeScript)

```typescript
/**
 * Descripción de la interfaz.
 * @interface
 */
interface MiInterfaz {
  /**
   * Descripción de la propiedad.
   * @type {string}
   */
  propiedad1: string;

  /**
   * Descripción del método.
   * @param {number} nombreParametro - Descripción del parámetro.
   * @returns {boolean} Descripción del valor de retorno.
   */
  metodo1(nombreParametro: number): boolean;
}
```

### Etiquetas Comunes

- `@param {Tipo} nombre - Descripción` - Documenta un parámetro
- `@returns {Tipo} Descripción` - Documenta el valor de retorno
- `@throws {TipoError} Descripción` - Documenta excepciones que podrían ser lanzadas
- `@example` - Proporciona ejemplos de uso
- `@see` - Refiere a documentación relacionada
- `@todo` - Indica cambios planificados
- `@deprecated` - Marca características obsoletas
- `@since versión` - Indica cuándo se agregó la característica
- `@async` - Indica que la función es asíncrona
- `@module` - Documenta a qué módulo pertenece un componente

## Ejemplo en la Estructura del Proyecto

Vea los comentarios JSDoc existentes en archivos como:

- `src/features/auth/domain/entities/auth.entity.ts`
- `src/features/auth/application/auth-login/auth-login.usecase.ts`

para ejemplos de documentación JSDoc adecuada siguiendo el estilo del proyecto.

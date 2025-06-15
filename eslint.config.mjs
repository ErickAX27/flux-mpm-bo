import withNuxt from './.nuxt/eslint.config.mjs';
import hexagonalArchitecture from 'eslint-plugin-hexagonal-architecture';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import vuePlugin from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import unicornPlugin from 'eslint-plugin-unicorn';
import stylistic from '@stylistic/eslint-plugin';
import jsdoc from 'eslint-plugin-jsdoc';

export default withNuxt([
  // Configuración base para todos los archivos
  {
    ignores: [
      'node_modules/**',
      '.nuxt/**',
      'dist/**',
      '.output/**',
      'package-lock.json',
      'yarn.lock',
      'pnpm-lock.yaml',
      '.DS_Store',
      '.env',
      '.env.*',
      'nuxt.config.ts',
      'eslint.config.mjs',
      'docs',
      'docs/**/*',
      '**/docs/**',
      '**/*.scss',
      'scripts',
      'scripts/**/*',
      '**/scripts/**',
    ],
    plugins: {
      '@typescript-eslint': tseslint,
      vue: vuePlugin,
      unicorn: unicornPlugin,
      stylistic: stylistic,
      jsdoc: jsdoc,
    },
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      // Disable rules
      'no-useless-catch': 'off',

      // Console rules
      'no-console': [
        'error',
        {
          allow: ['error'],
        },
      ],

      // Formatting rules
      quotes: ['error', 'single'], // No utilizar comillas dobles
      semi: ['error', 'never'], // No utilizar punto y coma al final de las sentencias
      'eol-last': ['error', 'always'], // Asegurar que cada archivo termine con un salto de línea
      'comma-dangle': ['error', 'never'], // No permitir comas finales en objetos y arreglos

      // Naming conventions
      '@typescript-eslint/naming-convention': [
        'error',
        // Clases en PascalCase
        {
          selector: 'class',
          format: ['PascalCase'],
        },
        // Interfaces en PascalCase
        {
          selector: 'interface',
          format: ['PascalCase'],
        },
        // Types en PascalCase
        {
          selector: 'typeAlias',
          format: ['PascalCase'],
        },
        // Enums en PascalCase
        {
          selector: 'enum',
          format: ['PascalCase'],
        },
        // Funciones en camelCase
        {
          selector: 'function',
          format: ['camelCase'],
        },
        // Variables en camelCase
        {
          selector: 'variable',
          format: ['camelCase', 'UPPER_CASE'], // Permitir constantes en UPPER_CASE
        },
        // Propiedades en camelCase
        {
          selector: 'property',
          format: ['camelCase'],
        },
        // Parámetros en camelCase
        {
          selector: 'parameter',
          format: ['camelCase'],
        },
      ],

      // File naming convention (kebab-case)
      'unicorn/filename-case': [
        'error',
        {
          case: 'kebabCase',
        },
      ],

      // Vue Component File Separation Rules
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/component-definition-name-casing': ['error', 'PascalCase'],
      'vue/match-component-file-name': [
        'error',
        {
          extensions: ['vue'],
          shouldMatchCase: true,
        },
      ],

      'vue/html-self-closing': [
        'error',
        {
          html: {
            void: 'never',
            normal: 'always',
            component: 'always',
          },
          svg: 'any',
          math: 'always',
        },
      ],

      // Custom rule to enforce component file separation
      'vue/require-component-is': 'error',
      'vue/require-name-property': 'error',
      'vue/require-prop-types': 'error',
      'vue/require-default-prop': 'error',
      'vue/require-valid-default-prop': 'error',

      // TypeScript Rules
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  // Configuración específica para archivos Vue
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue'],
      },
    },
    rules: {
      'vue/html-indent': ['error', 2],
      'vue/html-closing-bracket-newline': [
        'error',
        {
          singleline: 'never',
          multiline: 'always',
        },
      ],
      'vue/html-closing-bracket-spacing': 'error',
      'vue/first-attribute-linebreak': [
        'error',
        {
          singleline: 'ignore',
          multiline: 'below',
        },
      ],
      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: { max: 4 },
          multiline: { max: 1 },
        },
      ],
      'vue/multiline-html-element-content-newline': 'error',
      'stylistic/indent': ['error', 2],
    },
  },
  // Configuración específica para archivos en src, pages y components
  {
    files: [
      'src/**/*.{js,ts,vue,jsx,tsx}',
      'pages/**/*.{js,ts,vue,jsx,tsx}',
      'components/**/*.{js,ts,vue,jsx,tsx}',
    ],
    rules: {
      indent: ['error', 2],
      'vue/html-indent': ['error', 2],
      'vue/script-indent': ['error', 2],
      'vue/multiline-html-element-content-newline': 'error',
    },
  },
  // Configuración específica para la arquitectura hexagonal (solo en src)
  {
    files: ['src/**/*.{js,ts,vue,jsx,tsx}'],
    plugins: {
      'hexagonal-architecture': hexagonalArchitecture,
    },
    rules: {
      'hexagonal-architecture/enforce': 'error',
    },
    settings: {
      'hexagonal-architecture': {
        // Cada slice vertical tendrá su propia estructura hexagonal
        domainLayer: ['src/features/*/domain/**/*', 'src/shared/domain/**/*'],
        applicationLayer: ['src/features/*/application/**/*', 'src/shared/application/**/*'],
        infrastructureLayer: [
          'src/features/*/infrastructure/**/*',
          'src/shared/infrastructure/**/*',
        ],
        portsLayer: ['src/features/*/ports/**/*', 'src/shared/ports/**/*'],
      },
    },
  },
  // Configuración específica para documentación en archivos TypeScript de src
  {
    files: ['src/**/*.ts'],
    plugins: {
      jsdoc: jsdoc,
    },
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          publicOnly: false,
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ArrowFunctionExpression: false,
            FunctionExpression: false,
          },
        },
      ],
      'jsdoc/require-description': [
        'error',
        {
          contexts: ['FunctionDeclaration', 'MethodDefinition', 'ClassDeclaration'],
        },
      ],
      'jsdoc/require-param': 'error',
      'jsdoc/require-param-description': 'error',
      'jsdoc/require-param-type': 'error',
      'jsdoc/require-returns': 'error',
      'jsdoc/require-returns-description': 'error',
      'jsdoc/require-returns-type': 'error',
    },
  },
]);

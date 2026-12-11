import { defineWorkspace } from 'vitest/config';

// unit — слайсы Redux, правила, валидация форм, разбор ошибок API, отдельные компоненты.
// integration — всё приложение целиком (роутер + Redux/RTK Query + UI) против
// фейкового gateway на MSW: сценарии ролей клиента, менеджера и админа.
export default defineWorkspace([
  {
    extends: './vitest.config.ts',
    test: {
      name: 'unit',
      include: ['src/**/*.test.{ts,tsx}'],
      exclude: ['src/**/*.int.test.{ts,tsx}'],
    },
  },
  {
    extends: './vitest.config.ts',
    test: {
      name: 'integration',
      include: ['src/**/*.int.test.{ts,tsx}'],
      testTimeout: 15000,
    },
  },
]);

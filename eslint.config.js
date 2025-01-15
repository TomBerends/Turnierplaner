import prettierConfig from 'eslint-config-prettier';

export default [
  prettierConfig,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    ignores: ['**/assets/**/*.js', 'tailwind.config.js'],
    rules: {
      'class-methods-use-this': 'off',
      'linebreak-style': 'off',
      'no-irregular-whitespace': [
        'error',
        {
          skipTemplates: true,
        },
      ],
      'no-param-reassign': [
        'error',
        {
          props: true,
          ignorePropertyModificationsFor: ['app', 'req', 'res'],
        },
      ],
      'no-underscore-dangle': 'off',
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_|^(?:app|req|res|next)$',
          caughtErrorsIgnorePattern: '^_|^(?:err|error)$',
          varsIgnorePattern: '^_',
        },
      ],
    },
  },
];

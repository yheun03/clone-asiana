import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  { ignores: ['reference/**', '.preservation-backups/**'] },
  {
    rules: {
      'vue/html-self-closing': [
        'warn',
        { html: { void: 'always', normal: 'any', component: 'always' } },
      ],
    },
  },
)

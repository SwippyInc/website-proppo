import nextVitals from 'eslint-config-next/core-web-vitals'

// Next 16 removed `next lint`; this is the replacement (`npm run lint` → `eslint .`).
const config = [
  ...nextVitals,
  { ignores: ['.next/**', 'node_modules/**', 'public/**'] },
]

export default config

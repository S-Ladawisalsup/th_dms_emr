import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base must match the GitHub repo name so assets resolve on
// https://s-ladawisalsup.github.io/th_dms_emr/
export default defineConfig({
  plugins: [react()],
  base: '/th_dms_emr/',
})

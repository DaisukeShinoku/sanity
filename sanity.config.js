import {defineConfig} from 'sanity'
import { codeInput } from '@sanity/code-input'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'snbg',

  projectId: import.meta.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool(),
    visionTool(),
    codeInput(),
  ],

  schema: {
    types: schemaTypes,
  },
})

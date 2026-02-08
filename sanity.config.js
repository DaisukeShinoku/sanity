import {defineConfig} from 'sanity'
import { codeInput } from '@sanity/code-input'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'snbg',

  projectId: 'byigdzs0',
  dataset: 'local',

  plugins: [
    structureTool(),
    visionTool(),
    codeInput(),
  ],

  schema: {
    types: schemaTypes,
  },
})

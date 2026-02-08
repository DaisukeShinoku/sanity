import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'snbg',

  projectId: 'byigdzs0',
  dataset: 'local',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})

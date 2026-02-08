import { defineField, defineType } from 'sanity'

export const categoryType = defineType({
  name: 'category',
  title: 'カテゴリ',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'カテゴリ名',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: '説明',
      type: 'text',
    }),
  ],
})

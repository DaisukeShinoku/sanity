import { defineField, defineType } from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'ブログ記事',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'タイトル',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL用ID (UUID)',
      type: 'slug',
      description: '「Generate」ボタンでUUIDのようなランダム文字列を生成できます',
      options: {
        // デフォルトのタイトルベースではなく、ランダム文字列にしたい場合
        source: () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), 
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'カテゴリ',
      type: 'array',
      // 他のドキュメント（category）を参照する
      of: [{ type: 'reference', to: { type: 'category' } }],
    }),
    defineField({
      name: 'mainImage',
      title: 'メイン画像',
      type: 'image',
      options: { hotspot: true }, // 画像の切り抜き位置を指定可能にする
    }),
    defineField({
      name: 'thumbnailImage',
      title: 'サムネイル画像',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'body',
      title: '本文',
      // Rich Text形式（Portable Text）を使用
      // これにより、後にAstro側で「コードブロック」や「カスタムコンポーネント」を柔軟に扱えます
      type: 'array',
      of: [
        { type: 'block' }, 
        { type: 'image' },
        { 
          type: 'code', 
          title: 'コードブロック',
          options: {
            withLineNumbers: true, // 行番号表示
            languageAlternatives: [
              {title: 'TypeScript', value: 'typescript'},
              {title: 'JavaScript', value: 'javascript'},
              {title: 'CSS', value: 'css'},
              {title: 'HTML', value: 'html'},
              {title: 'Markdown', value: 'markdown'},
              {title: 'SQL', value: 'sql'},
              {title: 'JSON', value: 'json'},
              {title: 'YAML', value: 'yaml'},
              {title: 'XML', value: 'xml'},
              {title: 'Ruby', value: 'ruby'},
            ],
          }
        }
      ],
    }),
  ],
})

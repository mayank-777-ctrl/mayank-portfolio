import {defineConfig} from 'vite'

// Inline the small application bundle so the production page also opens from disk.
export default defineConfig({
  base: './',
  plugins: [{
    name: 'offline-entry',
    enforce: 'post',
    generateBundle(_, files) {
      const html = files['index.html']
      if (html?.type !== 'asset') return
      let markup = String(html.source)
      for (const [name, item] of Object.entries(files)) {
        if (item.type === 'chunk' && item.isEntry) {
          markup = markup.replace(/<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/, () => '<script type="module">'+item.code.replace(/<\/script/gi,'<\\/script')+'</script>')
          delete files[name]
        } else if (item.type === 'asset' && name.endsWith('.css')) {
          markup = markup.replace(/<link rel="stylesheet"[^>]*>/, () => '<style>'+item.source+'</style>')
          delete files[name]
        }
      }
      html.source = markup
    },
  }],
})

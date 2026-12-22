import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false
  },
  fonts: {
    heading: '"Instrument Serif", Georgia, serif',
    body: 'system-ui, sans-serif'
  },
  styles: {
    global: {
      body: { bg: 'var(--paper)', color: 'var(--ink)' }
    }
  },
  components: {
    Link: {
      baseStyle: { color: 'var(--link)', textUnderlineOffset: '3px' }
    }
  }
})

export default theme

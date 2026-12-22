import { useColorMode } from '@chakra-ui/react'
import { FiMoon, FiSun } from 'react-icons/fi'

const ThemeToggleButton = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={isDark ? 'Use light theme' : 'Use dark theme'}
      onClick={toggleColorMode}
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  )
}

export default ThemeToggleButton

import { ThemeProvider } from './contexts/ThemeContext'
import { Sky } from './components/Sky'
import { Garden } from './components/Garden'

function App() {
  return (
    <ThemeProvider>
      <Sky />
      <Garden />
    </ThemeProvider>
  )
}

export default App

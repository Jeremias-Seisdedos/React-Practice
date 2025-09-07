import Home from './components/Home'
import { DarkModeProvider } from './context/DarkModeContext'


function App() {
  return (
    <DarkModeProvider>
        <Home />
    </DarkModeProvider>
  )
}

export default App;




import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AllRoutes } from './routes/AllRoutes'
import { Header , Footer} from './components'
import { ScrollToTop } from './components/ScrollToTop'  

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <ScrollToTop/>
      <Header/>
     <AllRoutes/> 
     <Footer/>
    </div>
  )
}

export default App

import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import './App.css'

function App() {
  
  return (
    <div className = "dashboard"> 
      <Sidebar/>
      <Overview/>
    </div>
  )
}

export default App

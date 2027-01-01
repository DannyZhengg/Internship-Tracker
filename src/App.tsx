import {Routes, Route} from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Applications from './pages/Applications'
import Analytics from './pages/Analytics'
import History from './pages/History'
import './App.css'

function App() {
  return (
    <div className = "dashboard"> 
      <Sidebar/>
      
      <Routes>
        <Route path = "/" element = {<Overview/>} />
        <Route path = "/applications" element = {<Applications/>} />
        <Route path = "/analytics" element = {<Analytics/>} />
        <Route path = "/history" element = {<History/>} />
      </Routes>
    </div>
  )
}

export default App

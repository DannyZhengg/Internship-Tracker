import Sidebar from './components/Sidebar'
import './App.css'

function App() {
  
  return (
    <div className = "dashboard"> 
      <Sidebar />

      <main className = "main-content">
        <h1>Main Content</h1>
      </main>
    </div>
  )
}

export default App

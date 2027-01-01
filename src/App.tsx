import {Routes, Route} from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Applications from './pages/Applications'
import Analytics from './pages/Analytics'
import History from './pages/History'
import './App.css'
import { useState, useEffect } from 'react'
import type { RecruitingCycle } from './types/cycle'
import { getCycles, createCycle } from './api/cycles'

function App() {
  const [cycles, setCycles] = useState<RecruitingCycle[]>([])
  const [activeCycleId, setActiveCycleId] = useState("")

  useEffect(() => {
      getCycles()
          .then(data => {
              setCycles(data)

              if (data.length > 0) {
                  setActiveCycleId(data[0].id)
              }
          })
          .catch(error => console.error(error))
  }, [])

  async function handleCreateCycle(name: string) {
    try {
        const cycle = await createCycle(name)

        setCycles(prev => [cycle, ...prev])
        setActiveCycleId(cycle.id)
    } catch (error) {
        console.error(error)
        alert("Failed to create recruiting cycle")
    }
  }

  const activeCycle = cycles.find(
    cycle => cycle.id === activeCycleId
  )

  return (
    <div className = "dashboard"> 
      <Sidebar
          cycles={cycles}
          activeCycleId={activeCycleId}
          onSelectCycle={setActiveCycleId}
          onCreateCycle={handleCreateCycle}
      />
      
      <Routes>
        <Route
          path="/"
          element={
              activeCycle ? (
                  <Overview
                      key={activeCycle.id}
                      cycle={activeCycle}
                  />
              ) : (
                  <main className="main-content">
                      <p>Select or create a recruiting cycle.</p>
                  </main>
              )
          }
      />
        <Route
            path="/applications"
            element={
                activeCycle ? (
                    <Applications
                        key={activeCycle.id}
                        cycle={activeCycle}
                    />
                ) : (
                    <main className="main-content">
                        <p>Select or create a recruiting cycle.</p>
                    </main>
                )
            }
        />
        <Route
          path="/analytics"
          element={
              activeCycle ? (
                  <Analytics
                      key={activeCycle.id}
                      cycle={activeCycle}
                  />
              ) : (
                  <main className="main-content">
                      <p>Select or create a recruiting cycle.</p>
                  </main>
              )
          }
      />
        <Route path = "/history" element = {<History/>} />
      </Routes>
    </div>
  )
}

export default App

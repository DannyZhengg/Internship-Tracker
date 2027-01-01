import { Routes, Route, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Applications from './pages/Applications'
import Analytics from './pages/Analytics'
import History from './pages/History'
import './App.css'
import { useState, useEffect } from 'react'
import type { RecruitingCycle } from './types/cycle'
import {
    getCycles,
    createCycle,
    renameCycle,
    deleteCycle
} from './api/cycles'
import Settings from './pages/Settings'
import type { Theme } from './types/theme'
import { useAuth } from '@clerk/react'

function App() {
  const [cycles, setCycles] = useState<RecruitingCycle[]>([])
  const [activeCycleId, setActiveCycleId] = useState("")
  const navigate = useNavigate()
  const { getToken } = useAuth()

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme")

    if (saved === "light" || saved === "dark" || saved === "system") {
          return saved
      }

      return "light"
      })

  useEffect(() => {
      const media = window.matchMedia("(prefers-color-scheme: dark)")

      function applyTheme() {
          const resolvedTheme = theme === "system"
              ? (media.matches ? "dark" : "light")
              : theme

          document.documentElement.dataset.theme = resolvedTheme
      }

      applyTheme()
      localStorage.setItem("theme", theme)

      media.addEventListener("change", applyTheme)

      return () => {
          media.removeEventListener("change", applyTheme)
      }
  }, [theme])

  function handleExploreCycle(id: string) {
      setActiveCycleId(id)
      navigate("/analytics")
  }

  useEffect(() => {
      getCycles(getToken)
          .then(data => {
              setCycles(data)

              const savedId = localStorage.getItem("activeCycleId")

              const savedCycle = data.find(
                  cycle => cycle.id === savedId
              )

              setActiveCycleId(
                  savedCycle?.id ?? data[0]?.id ?? ""
              )
          })
          .catch(console.error)
  }, [])

  useEffect(() => {
      if (activeCycleId) {
          localStorage.setItem("activeCycleId", activeCycleId)
      }
  }, [activeCycleId])

  async function handleCreateCycle(name: string) {
    try {
        const cycle = await createCycle(name, getToken)

        setCycles(prev => [cycle, ...prev])
        setActiveCycleId(cycle.id)
    } catch (error) {
        console.error(error)
        alert("Failed to create recruiting cycle")
    }
  }

  async function handleRenameCycle(id: string, name: string) {
    try {
        const updated = await renameCycle(id, name, getToken)

        setCycles(prev =>
            prev.map(cycle =>
                cycle.id === id ? updated : cycle
            )
        )
    } catch {
        alert("Failed to rename cycle")
    }
  }

  async function handleDeleteCycle(id: string) {
      try {
          await deleteCycle(id, getToken)

          const remaining = cycles.filter(cycle => cycle.id !== id)

          setCycles(remaining)

          if (activeCycleId === id) {
              setActiveCycleId(remaining[0]?.id ?? "")
          }
      } catch {
          alert("Failed to delete cycle")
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
        onRenameCycle={handleRenameCycle}
        onDeleteCycle={handleDeleteCycle}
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
        <Route
          path="/history"
          element={
              <History
                  cycles={cycles}
                  onExploreCycle={handleExploreCycle}
              />
          }
        />
        <Route
          path="/settings"
          element={
              <Settings
                  cycles={cycles}
                  activeCycleId={activeCycleId}
                  onSelectCycle={setActiveCycleId}
                  onRenameCycle={handleRenameCycle}
                  onDeleteCycle={handleDeleteCycle}
                  theme={theme}
                  onThemeChange={setTheme}
              />
          }
      />
      </Routes>
    </div>
  )
}

export default App

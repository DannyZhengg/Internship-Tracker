import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider, Show, SignIn } from '@clerk/react'
import './index.css'
import App from './App.tsx'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
    throw new Error("Missing Clerk publishable key")
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
            <BrowserRouter>
                <Show when="signed-in">
                    <App />
                </Show>

                <Show when="signed-out">
                    <div className="auth-page">
                        <SignIn routing="hash" />
                    </div>
                </Show>
            </BrowserRouter>
        </ClerkProvider>
    </StrictMode>,
)
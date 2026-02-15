import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'
import { router } from './routes'
import { RainEffect } from './components/RainEffect'

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <RainEffect />
        <RouterProvider router={router} />
      </DataProvider>
    </AuthProvider>
  )
}

export default App

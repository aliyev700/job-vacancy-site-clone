import { useState } from 'react'


import { RouterProvider } from 'react-router-dom'
import { router } from '../src/router'

function App() {
  const [] = useState(0)

  return (
    <>
    <RouterProvider router={router} />

      
    </>
  )
}

export default App

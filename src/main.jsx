import List from "./List.jsx"
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <List></List>
  </StrictMode>,
)

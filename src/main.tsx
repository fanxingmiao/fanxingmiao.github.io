import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Entry from './Entry.tsx'
import StageExperience from './StageExperience.tsx'
import { findExperienceStage } from './stage-data.ts'

const requestedStage = new URLSearchParams(window.location.search).get('stage')
const experienceStage = findExperienceStage(requestedStage)
const page = requestedStage === 'undergraduate'
  ? <App />
  : experienceStage
    ? <StageExperience stage={experienceStage} />
    : <Entry />

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {page}
  </StrictMode>,
)

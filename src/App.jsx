import { Routes, Route, useParams } from 'react-router-dom'
import CustomCursor from './components/customcursor'
import Preloader from './components/preloader'
import ProjectTransitionOverlay from './components/ProjectTransitionOverlay'
import { ProjectTransitionProvider } from './context/ProjectTransitionContext'
import HomePage from './pages/HomePage'
import ProjectCase from './pages/ProjectCase'

function ProjectCaseRoute() {
  const { slug } = useParams()
  return <ProjectCase slug={slug} />
}

export default function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ProjectTransitionProvider>
        <ProjectTransitionOverlay />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<ProjectCaseRoute />} />
        </Routes>
      </ProjectTransitionProvider>
    </>
  )
}

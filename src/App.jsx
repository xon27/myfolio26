import { Routes, Route, useParams } from 'react-router-dom'
import CustomCursor from './components/customcursor'
import Navbar from './components/navbar'
import Preloader from './components/preloader'
import ProjectTransitionOverlay from './components/ProjectTransitionOverlay'
import { ProjectTransitionProvider } from './context/ProjectTransitionContext'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import ProjectCase from './pages/ProjectCase'

function ProjectCaseRoute() {
  const { slug } = useParams()
  return <ProjectCase key={slug} slug={slug} />
}

export default function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ProjectTransitionProvider>
        <Navbar />
        <ProjectTransitionOverlay />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<ProjectCaseRoute />} />
        </Routes>
      </ProjectTransitionProvider>
    </>
  )
}

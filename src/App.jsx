import { Navigate, Route, Routes } from 'react-router-dom'
import Preloader from './components/common/Preloader/Preloader'
import Layout from './components/layout/Layout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import CompletedProjects from './pages/Projects/CompletedProjects'
import RunningProjects from './pages/Projects/RunningProjects'
import UpcomingProjects from './pages/Projects/UpcomingProjects'
import ProjectDetail from './pages/Projects/ProjectDetail'
import Contact from './pages/Contact/Contact'
import Companies from './pages/Companies/Companies'
import Team from './pages/Team/Team'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  return (
    <>
    <Preloader />
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/team" element={<Team />} />
        <Route path="/projects" element={<Navigate to="/projects/running" replace />} />
        <Route path="/projects/completed" element={<CompletedProjects />} />
        <Route path="/projects/running" element={<RunningProjects />} />
        <Route path="/projects/running/:id" element={<ProjectDetail />} />
        <Route path="/projects/upcoming" element={<UpcomingProjects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </>
  )
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import ProfilePage from './pages/ProfilePage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectPage from './pages/ProjectPage'
import './immersive.css'

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><Routes><Route element={<SiteLayout/>}><Route path="/" element={<ProfilePage/>}/><Route path="/competences" element={<SkillsPage/>}/><Route path="/projets" element={<ProjectsPage/>}/><Route path="/projets/:slug" element={<ProjectPage/>}/></Route><Route path="*" element={<ProfilePage/>}/></Routes></HashRouter></StrictMode>)

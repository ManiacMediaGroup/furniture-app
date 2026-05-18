import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Layout from './components/Layout'
import ProjectsPage from './components/ProjectsPage'
import ProjectDetail from './components/ProjectDetail'
import ProductsPage from './components/ProductsPage'
import ArchivePage from './components/ArchivePage'
import AdminLayout from './components/Admin/AdminLayout'
import AdminProjects from './components/Admin/AdminProjects'
import AdminProducts from './components/Admin/AdminProducts'
import AdminUsers from './components/Admin/AdminUsers'
import AdminArchive from './components/Admin/AdminArchive'
import Login from './components/Login'
import { useAuth } from './context/AuthContext'

function AuthGuard({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="p-8 text-center">Загрузка...</div>
  if (!user) return <Login />
  return children
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AuthGuard><Outlet /></AuthGuard>}>
          <Route element={<Layout />}>
            <Route path="/" element={<ProjectsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/archive" element={<ArchivePage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminProjects />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="archive" element={<AdminArchive />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Router>
  )
}

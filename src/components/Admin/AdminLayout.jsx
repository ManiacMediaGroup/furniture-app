import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isProjectsActive = location.pathname === '/admin' || location.pathname === '/admin/projects'

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="admin-panel">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Администрирование</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
          >
            Выйти
          </button>
        </div>
      </div>
      <nav className="admin-nav flex gap-6 mb-8 border-b pb-2">
        <NavLink
          to="/admin/projects"
          className={({ isActive }) =>
            `text-lg ${isActive || isProjectsActive ? 'text-blue-700 font-bold border-b-2 border-blue-700' : 'text-gray-600'} pb-1`
          }
        >
          Проекты
        </NavLink>
        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `text-lg ${isActive ? 'text-blue-700 font-bold border-b-2 border-blue-700' : 'text-gray-600'} pb-1`
          }
        >
          Товары
        </NavLink>
        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `text-lg ${isActive ? 'text-blue-700 font-bold border-b-2 border-blue-700' : 'text-gray-600'} pb-1`
          }
        >
          Пользователи
        </NavLink>
        <NavLink
          to="/admin/archive"
          className={({ isActive }) =>
            `text-lg ${isActive ? 'text-blue-700 font-bold border-b-2 border-blue-700' : 'text-gray-600'} pb-1`
          }
        >
          Архив
        </NavLink>
      </nav>
      <Outlet />
    </div>
  )
}
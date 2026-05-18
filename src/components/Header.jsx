import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { user } = useAuth()

  return (
    <header className="header bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 grid grid-cols-3 items-center">
        <div className="header__logo text-2xl font-bold tracking-wide">
          Министерство мебели
        </div>
        <nav className="header__nav flex justify-center gap-8 text-lg">
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `hover:text-yellow-400 transition ${isActive ? 'text-yellow-400 font-semibold' : ''}`
            }
          >
            Проекты в работе
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `hover:text-yellow-400 transition ${isActive ? 'text-yellow-400 font-semibold' : ''}`
            }
          >
            Товар на складе
          </NavLink>
          <NavLink
            to="/archive"
            className={({ isActive }) =>
              `hover:text-yellow-400 transition ${isActive ? 'text-yellow-400 font-semibold' : ''}`
            }
          >
            Архив
          </NavLink>
        </nav>
        <div className="header__admin flex justify-end items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-300">{user.username}</span>
              <NavLink
                to="/admin"
                className="admin-btn bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-4 rounded transition"
              >
                adminpanel
              </NavLink>
            </>
          ) : (
            <NavLink
              to="/admin"
              className="admin-btn bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-4 rounded transition"
            >
              Админка
            </NavLink>
          )}
        </div>
      </div>
    </header>
  )
}
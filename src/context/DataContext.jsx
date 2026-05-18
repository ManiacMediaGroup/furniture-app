import { createContext, useContext, useReducer, useEffect, useState } from 'react'

const DataContext = createContext()

const API_BASE = '/api'

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload }
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p =>
          p.id === action.payload.id ? action.payload : p
        )
      }
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload)
      }
    case 'SET_USERS':
      return { ...state, users: action.payload }
    case 'ADD_USER':
      return { ...state, users: [...state.users, action.payload] }
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map(u => u.id === action.payload.id ? action.payload : u)
      }
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(u => u.id !== action.payload)
      }
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload }
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] }
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        )
      }
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload)
      }
    case 'SET_FILES':
      return { ...state, files: action.payload }
    case 'ADD_FILE':
      return { ...state, files: [...state.files, action.payload] }
    case 'DELETE_FILE':
      return {
        ...state,
        files: state.files.filter(f => f.id !== action.payload)
      }
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload }
    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] }
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload.id ? action.payload : c
        )
      }
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(c => c.id !== action.payload)
      }
    default:
      return state
  }
}

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    projects: [],
    products: [],
    users: [],
    categories: [],
    files: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/projects.php`).then(r => r.json()),
      fetch(`${API_BASE}/products.php`).then(r => r.json()),
      fetch(`${API_BASE}/categories.php`).then(r => r.json()),
      fetch(`${API_BASE}/users.php`).then(r => r.ok ? r.json() : []),
    ]).then(([projects, products, categories, users]) => {
      dispatch({ type: 'SET_PROJECTS', payload: projects })
      dispatch({ type: 'SET_PRODUCTS', payload: products })
      dispatch({ type: 'SET_CATEGORIES', payload: categories })
      dispatch({ type: 'SET_USERS', payload: users })
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
  }, [])

  const apiAddProject = async (project) => {
    try {
      const res = await fetch(`${API_BASE}/projects.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(project),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'ADD_PROJECT', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiUpdateProject = async (project) => {
    try {
      const res = await fetch(`${API_BASE}/projects.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(project),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'UPDATE_PROJECT', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiDeleteProject = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/projects.php`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      dispatch({ type: 'DELETE_PROJECT', payload: id })
      return true
    } catch (e) {
      return false
    }
  }

  const apiArchiveProject = async (id, archived) => {
    try {
      const res = await fetch(`${API_BASE}/projects.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id, archived: archived ? 1 : 0 }),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'UPDATE_PROJECT', payload: data })
      return true
    } catch (e) {
      return false
    }
  }

  const apiAddProduct = async (product) => {
    try {
      const res = await fetch(`${API_BASE}/products.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(product),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'ADD_PRODUCT', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiUpdateProduct = async (product) => {
    try {
      const res = await fetch(`${API_BASE}/products.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(product),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'UPDATE_PRODUCT', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiDeleteProduct = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/products.php`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      dispatch({ type: 'DELETE_PRODUCT', payload: id })
      return true
    } catch (e) {
      return false
    }
  }

  const apiAddUser = async (user) => {
    try {
      const res = await fetch(`${API_BASE}/users.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(user),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'ADD_USER', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiUpdateUser = async (user) => {
    try {
      const res = await fetch(`${API_BASE}/users.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(user),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'UPDATE_USER', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiDeleteUser = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/users.php`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      dispatch({ type: 'DELETE_USER', payload: id })
      return true
    } catch (e) {
      return false
    }
  }

  const apiAddCategory = async (category) => {
    try {
      const res = await fetch(`${API_BASE}/categories.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(category),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'ADD_CATEGORY', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiUpdateCategory = async (category) => {
    try {
      const res = await fetch(`${API_BASE}/categories.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(category),
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'UPDATE_CATEGORY', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiFetchFiles = async (projectId) => {
    try {
      const res = await fetch(`${API_BASE}/files.php?project_id=${projectId}`)
      const data = await res.json()
      dispatch({ type: 'SET_FILES', payload: data })
      return data
    } catch (e) {
      return []
    }
  }

  const apiUploadFile = async (projectId, file) => {
    try {
      const formData = new FormData()
      formData.append('project_id', projectId)
      formData.append('file', file)
      const res = await fetch(`${API_BASE}/files.php`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      dispatch({ type: 'ADD_FILE', payload: data })
      return data
    } catch (e) {
      return null
    }
  }

  const apiDeleteFile = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/files.php`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      dispatch({ type: 'DELETE_FILE', payload: id })
      return true
    } catch (e) {
      return false
    }
  }

  const apiDeleteCategory = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/categories.php`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      dispatch({ type: 'DELETE_CATEGORY', payload: id })
      return true
    } catch (e) {
      return false
    }
  }

  const value = {
    state,
    dispatch,
    loading,
    apiAddProject,
    apiUpdateProject,
    apiDeleteProject,
    apiArchiveProject,
    apiAddProduct,
    apiUpdateProduct,
    apiDeleteProduct,
    apiAddUser,
    apiUpdateUser,
    apiDeleteUser,
    apiAddCategory,
    apiUpdateCategory,
    apiDeleteCategory,
    apiFetchFiles,
    apiUploadFile,
    apiDeleteFile,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => useContext(DataContext)

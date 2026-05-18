import { useState } from 'react'
import { useData } from '../../context/DataContext'

const emptyUser = {
  username: '',
  password: ''
}

export default function AdminUsers() {
  const { state, apiAddUser, apiUpdateUser, apiDeleteUser } = useData()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyUser)

  const users = state.users || []

  const handleEdit = (user) => {
    setEditing(user.id)
    setForm({ ...user, password: '' })
  }

  const handleAdd = async () => {
    await apiAddUser(form)
    setEditing(null)
    setForm(emptyUser)
  }

  const handleUpdate = async () => {
    await apiUpdateUser(form)
    setEditing(null)
    setForm(emptyUser)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить пользователя?')) {
      await apiDeleteUser(id)
    }
  }

  const handleCancel = () => {
    setEditing(null)
    setForm(emptyUser)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="admin-users">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Пользователи</h2>
        {!editing && (
          <button
            onClick={() => setEditing('new')}
            className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
          >
            Добавить пользователя
          </button>
        )}
      </div>

      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            editing === 'new' ? handleAdd() : handleUpdate()
          }}
          className="bg-gray-100 p-6 rounded-lg mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            name="username"
            placeholder="Имя пользователя"
            value={form.username}
            onChange={handleChange}
            className="p-2 border rounded"
            required
          />
          <input
            name="password"
            type="text"
            placeholder={editing === 'new' ? 'Пароль' : 'Новый пароль (пусто — не менять)'}
            value={form.password}
            onChange={handleChange}
            className="p-2 border rounded"
            required={editing === 'new'}
          />
          <div className="col-span-full flex gap-4">
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700"
            >
              {editing === 'new' ? 'Добавить' : 'Сохранить'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600"
            >
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Имя пользователя</th>
              <th className="border p-2">Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="border p-2">{user.username}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => handleEdit(user)} className="text-blue-600 underline">Ред.</button>
                  <button onClick={() => handleDelete(user.id)} className="text-red-600 underline">Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

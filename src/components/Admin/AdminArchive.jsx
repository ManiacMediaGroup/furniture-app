import { useData } from '../../context/DataContext'

export default function AdminArchive() {
  const { state, apiArchiveProject, apiDeleteProject } = useData()
  const archived = state.projects.filter(p => p.archived == 1)

  const handleRestore = async (id) => {
    await apiArchiveProject(id, false)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить проект навсегда?')) {
      await apiDeleteProject(id)
    }
  }

  return (
    <div className="admin-archive">
      <h2 className="text-2xl font-semibold mb-6">Архив проектов</h2>
      {archived.length === 0 ? (
        <p className="text-gray-500">В архиве пока нет проектов.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Название</th>
                <th className="border p-2">Клиент</th>
                <th className="border p-2">Дата</th>
                <th className="border p-2">Сумма</th>
                <th className="border p-2">Прибыль</th>
                <th className="border p-2">Действия</th>
              </tr>
            </thead>
            <tbody>
              {archived.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="border p-2">{p.project_name}</td>
                  <td className="border p-2">{p.client_FIO}</td>
                  <td className="border p-2">{p.dogovor_date}</td>
                  <td className="border p-2">{Number(p.dogovor_cost).toLocaleString()} руб.</td>
                  <td className="border p-2">{Number(p.dogovor_prib).toLocaleString()} руб.</td>
                  <td className="border p-2 flex gap-2">
                    <button onClick={() => handleRestore(p.id)} className="text-green-600 underline">Восстановить</button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-600 underline">Удалить</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

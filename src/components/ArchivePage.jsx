import { useData } from '../context/DataContext'
import { Link } from 'react-router-dom'

export default function ArchivePage() {
  const { state } = useData()
  const archived = state.projects.filter(p => p.archived == 1)

  return (
    <section className="archive-page">
      <h1 className="text-3xl font-bold mb-8">Архив проектов</h1>
      {archived.length === 0 ? (
        <p className="text-gray-500">В архиве пока нет проектов.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">Название</th>
                <th className="border p-3 text-left">Клиент</th>
                <th className="border p-3 text-left">Дата</th>
                <th className="border p-3 text-left">Сумма</th>
                <th className="border p-3 text-left">Прибыль</th>
              </tr>
            </thead>
            <tbody>
              {archived.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="border p-3">
                    <Link to={`/projects/${p.id}`} className="text-blue-600 underline">{p.project_name}</Link>
                  </td>
                  <td className="border p-3">{p.client_FIO}</td>
                  <td className="border p-3">{p.dogovor_date}</td>
                  <td className="border p-3">{Number(p.dogovor_cost).toLocaleString()} руб.</td>
                  <td className="border p-3">{Number(p.dogovor_prib).toLocaleString()} руб.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

import { useParams, Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useEffect, useState } from 'react'

function isOverdue(dateStr) {
  if (!dateStr) return false
  const parts = dateStr.split('.')
  if (parts.length !== 3) return false
  const [d, m, y] = parts
  const date = new Date(+y, +m - 1, +d)
  if (isNaN(date.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}

function getOverdueDays(dateStr) {
  if (!dateStr) return 0
  const parts = dateStr.split('.')
  if (parts.length !== 3) return 0
  const [d, m, y] = parts
  const date = new Date(+y, +m - 1, +d)
  if (isNaN(date.getTime())) return 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = today - date
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export default function ProjectDetail() {
  const { id } = useParams()
  const { state, apiFetchFiles } = useData()
  const [projectFiles, setProjectFiles] = useState([])
  const project = state.projects.find(p => p.id === parseInt(id))

  useEffect(() => {
    if (id) {
      apiFetchFiles(parseInt(id)).then(files => setProjectFiles(files))
    }
  }, [id])

  if (!project) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-red-500">Проект не найден</h2>
        <Link to="/projects" className="text-blue-600 underline mt-4 inline-block">
          Вернуться к списку
        </Link>
      </div>
    )
  }

  const overdue = isOverdue(project.dogovor_srok)
  const overdueDays = getOverdueDays(project.dogovor_srok)

  return (
    <article className="project-detail max-w-4xl mx-auto">
      <Link to="/projects" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Назад к проектам
      </Link>
      <h1 className="text-3xl font-bold mb-8">{project.project_name}</h1>

      <section className="dogovor grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 bg-white p-6 rounded-lg shadow">
        <div className="dogovor__item">
          <h4 className="text-sm text-gray-500">Дата договора</h4>
          <p className="text-lg font-medium">{project.dogovor_date}</p>
        </div>
        <div className="dogovor__item">
          <h4 className="text-sm text-gray-500">Сумма</h4>
          <p className="text-lg font-medium">{project.dogovor_cost.toLocaleString()} руб.</p>
        </div>
        <div className="dogovor__item">
          <h4 className="text-sm text-gray-500">Срок</h4>
          <p className={`text-lg font-semibold ${overdue ? 'text-red-600' : 'text-green-600'}`}>
            {project.dogovor_srok}
            {overdue && <span className="text-red-500 text-sm ml-2">просрочка {overdueDays} дн.</span>}
          </p>
        </div>
        <div className="dogovor__item">
          <h4 className="text-sm text-gray-500">Прибыль</h4>
          <p className="text-lg font-medium">{project.dogovor_prib.toLocaleString()} руб.</p>
        </div>
      </section>

      {projectFiles.length > 0 && (
        <section className="files bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-2xl font-semibold mb-4">Файлы</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {projectFiles.map(f => {
              const ext = f.original_name.split('.').pop().toLowerCase()
              const imgExts = ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'bmp', 'ico']
              const isImage = imgExts.includes(ext)
              return (
                <a
                  key={f.id}
                  href={`/api/files.php?download=${f.id}`}
                  download
                  className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:shadow-md hover:border-blue-300 transition-all group"
                >
                  {isImage ? (
                    <img
                      src={`/api/files.php?download=${f.id}`}
                      alt={f.original_name}
                      className="w-16 h-16 object-contain rounded"
                    />
                  ) : (
                    <span className="text-4xl">
                      {ext === 'pdf' ? '📄' : ['doc', 'docx'].includes(ext) ? '📝' : ['xls', 'xlsx', 'csv'].includes(ext) ? '📊' : ['zip', 'rar', '7z', 'tar', 'gz'].includes(ext) ? '📦' : ['dwg', 'dxf', 'cdr'].includes(ext) ? '📐' : ['txt'].includes(ext) ? '📃' : '📁'}
                    </span>
                  )}
                  <span className="text-xs text-center text-gray-600 group-hover:text-blue-600 break-all leading-tight">
                    {f.original_name}
                  </span>
                  <span className="text-xs text-gray-400">{(f.file_size / 1024).toFixed(1)} KB</span>
                </a>
              )
            })}
          </div>
        </section>
      )}

      <section className="stages bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Этапы работы</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">Технолог</th>
              <th className="border p-3 text-left">Производство</th>
              <th className="border p-3 text-left">Фурнитура</th>
              <th className="border p-3 text-left">Установка</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">{project.dogovor_tech}</td>
              <td className="border p-3">{project.dogovor_proizv}</td>
              <td className="border p-3">{project.dogovor_furnitura}</td>
              <td className="border p-3">{project.dogovor_ustanovka}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </article>
  )
}
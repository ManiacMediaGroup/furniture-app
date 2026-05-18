import { Link } from 'react-router-dom'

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

export default function ProjectCard({ project }) {
  const overdue = isOverdue(project.dogovor_srok)
  const overdueDays = getOverdueDays(project.dogovor_srok)
  return (
    <Link
      to={`/projects/${project.id}`}
      className="project-card block border rounded-lg p-4 bg-white hover:shadow-lg transition cursor-pointer"
    >
      <h3 className="text-xl font-semibold mb-2">{project.project_name}</h3>
      <p className="text-gray-500">Дата договора: {project.dogovor_date}</p>
      {project.dogovor_srok && (
        <p className="text-sm mt-1">
          Срок: <span className={`font-semibold ${overdue ? 'text-red-600' : 'text-green-600'}`}>{project.dogovor_srok}</span>
          {overdue && <span className="text-red-500 text-xs ml-1">просрочка {overdueDays} дн.</span>}
        </p>
      )}
    </Link>
  )
}
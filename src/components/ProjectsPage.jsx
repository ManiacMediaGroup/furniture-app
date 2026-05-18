import { useData } from '../context/DataContext'
import ProjectCard from './ProjectCard'

export default function ProjectsPage() {
  const { state } = useData()
  const projects = state.projects.filter(p => p.archived != 1)
  const totalCost = projects.reduce((s, p) => s + Number(p.dogovor_cost || 0), 0)
  const totalProfit = projects.reduce((s, p) => s + Number(p.dogovor_prib || 0), 0)

  return (
    <section className="projects-page">
      <h1 className="text-3xl font-bold mb-8">Проекты в работе</h1>
      <div className="flex gap-8 mb-8 p-4 bg-white rounded-lg shadow">
        <div>
          <span className="text-gray-500 text-sm">Общая сумма проектов</span>
          <p className="text-2xl font-bold">{totalCost.toLocaleString()} руб.</p>
        </div>
        <div>
          <span className="text-gray-500 text-sm">Постоплата</span>
          <p className="text-2xl font-bold">{totalProfit.toLocaleString()} руб.</p>
        </div>
      </div>
      <div className="projects-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
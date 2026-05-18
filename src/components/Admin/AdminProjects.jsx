import { useState, useMemo, useEffect } from 'react'
import { useData } from '../../context/DataContext'

const RUSSIAN_HOLIDAYS = new Set([
  '01-01', '01-02', '01-03', '01-04', '01-05', '01-06', '01-07', '01-08',
  '02-23', '03-08', '05-01', '05-09', '06-12', '11-04',
])

function isHoliday(date) {
  const mmdd = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  return RUSSIAN_HOLIDAYS.has(mmdd)
}

function getEndDate(startDateStr, workingDays) {
  if (!startDateStr || !workingDays || workingDays < 1) return ''
  const date = new Date(startDateStr)
  if (isNaN(date.getTime())) return ''
  let count = 0
  while (count < workingDays) {
    date.setDate(date.getDate() + 1)
    const day = date.getDay()
    if (day === 0 || day === 6) continue
    if (isHoliday(date)) {
      date.setDate(date.getDate() + 1)
      continue
    }
    count++
  }
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = date.getFullYear()
  return `${d}.${m}.${y}`
}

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

function getProjectStatus(project) {
  if (project.dogovor_ustanovka === 'Установлен') return 'Готово'
  return 'В работе'
}

const emptyProject = {
  project_name: '',
  client_FIO: '',
  client_address: '',
  client_phone: '',
  dogovor_date: '',
  dogovor_cost: 0,
  dogovor_srok: '',
  dogovor_prib: 0,
  dogovor_tech: 'Не отправлен',
  dogovor_proizv: 'Не отправлен',
  dogovor_furnitura: 'В наличии',
  dogovor_ustanovka: 'Не установлен'
}

export default function AdminProjects() {
  const { state, apiAddProject, apiUpdateProject, apiDeleteProject, apiArchiveProject, apiFetchFiles, apiUploadFile, apiDeleteFile } = useData()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyProject)
  const [workingDays, setWorkingDays] = useState(0)
  const [projectFiles, setProjectFiles] = useState([])

  useEffect(() => {
    if (editing && editing !== 'new') {
      apiFetchFiles(editing).then(files => setProjectFiles(files))
    } else {
      setProjectFiles([])
    }
  }, [editing])

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const result = await apiUploadFile(editing, file)
    if (result) {
      setProjectFiles(prev => [...prev, result])
    }
    e.target.value = ''
  }

  const handleFileDelete = async (fileId) => {
    if (!window.confirm('Удалить файл?')) return
    const result = await apiDeleteFile(fileId)
    if (result) {
      setProjectFiles(prev => prev.filter(f => f.id !== fileId))
    }
  }

  const projects = state.projects.filter(p => p.archived != 1)

  const endDate = useMemo(() =>
    getEndDate(form.dogovor_date, workingDays),
    [form.dogovor_date, workingDays]
  )

  const handleEdit = (project) => {
    setEditing(project.id)
    setForm({ ...project })
    setWorkingDays(0)
  }

  const handleAdd = async () => {
    await apiAddProject({ ...form, dogovor_srok: endDate || form.dogovor_srok })
    setEditing(null)
    setForm(emptyProject)
    setWorkingDays(0)
  }

  const handleUpdate = async () => {
    const srok = endDate || form.dogovor_srok
    await apiUpdateProject({ ...form, dogovor_srok: srok })
    setEditing(null)
    setForm(emptyProject)
    setWorkingDays(0)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить проект?')) {
      await apiDeleteProject(id)
    }
  }

  const handleArchive = async (id) => {
    if (window.confirm('Отправить проект в архив?')) {
      await apiArchiveProject(id, true)
    }
  }

  const handleCancel = () => {
    setEditing(null)
    setForm(emptyProject)
    setWorkingDays(0)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleWorkingDaysChange = (e) => {
    setWorkingDays(Number(e.target.value))
  }

  return (
    <div className="admin-projects">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Список проектов</h2>
        {!editing && (
          <button
            onClick={() => setEditing('new')}
            className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
          >
            Добавить проект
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
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Название проекта</span>
            <input name="project_name" placeholder="Напр. Кухня «Венеция»" value={form.project_name} onChange={handleChange} className="p-2 border rounded" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">ФИО клиента</span>
            <input name="client_FIO" placeholder="Иванов Иван Иванович" value={form.client_FIO} onChange={handleChange} className="p-2 border rounded" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Адрес клиента</span>
            <input name="client_address" placeholder="ул. Ленина, д. 10, кв. 5" value={form.client_address} onChange={handleChange} className="p-2 border rounded" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Телефон клиента</span>
            <input name="client_phone" placeholder="+7(999)123-45-67" value={form.client_phone} onChange={handleChange} className="p-2 border rounded" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Дата договора</span>
            <input name="dogovor_date" type="date" value={form.dogovor_date} onChange={handleChange} className="p-2 border rounded" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Сумма договора (₽)</span>
            <input name="dogovor_cost" type="number" placeholder="250000" value={form.dogovor_cost} onChange={handleChange} className="p-2 border rounded" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Рабочих дней на выполнение</span>
            <input type="number" min="1" placeholder="45" value={workingDays || ''} onChange={handleWorkingDaysChange} className="p-2 border rounded" />
          </label>
          {endDate && (
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-gray-700">Дата окончания (расчёт)</span>
              <span className="p-2 border rounded bg-white font-semibold">{endDate}</span>
            </div>
          )}

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Прибыль (₽)</span>
            <input name="dogovor_prib" type="number" placeholder="80000" value={form.dogovor_prib} onChange={handleChange} className="p-2 border rounded" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Статус (техническая документация)</span>
            <select name="dogovor_tech" value={form.dogovor_tech} onChange={handleChange} className="p-2 border rounded">
              <option>Не отправлен</option>
              <option>В работе</option>
              <option>Готово</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Статус (производство)</span>
            <select name="dogovor_proizv" value={form.dogovor_proizv} onChange={handleChange} className="p-2 border rounded">
              <option>Не отправлен</option>
              <option>В работе</option>
              <option>Готово</option>
              <option>Доставлен</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Фурнитура</span>
            <select name="dogovor_furnitura" value={form.dogovor_furnitura} onChange={handleChange} className="p-2 border rounded">
              <option>В наличии</option>
              <option>Не в наличии</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Установка</span>
            <select name="dogovor_ustanovka" value={form.dogovor_ustanovka} onChange={handleChange} className="p-2 border rounded">
              <option>Установлен</option>
              <option>Не установлен</option>
            </select>
          </label>
          {editing !== 'new' && (
            <div className="col-span-full border-t pt-4">
              <h3 className="text-lg font-semibold mb-3">Файлы проекта</h3>
              {projectFiles.length > 0 && (
                <ul className="mb-3 space-y-2">
                  {projectFiles.map(f => (
                    <li key={f.id} className="flex items-center justify-between bg-white p-2 rounded border">
                      <a
                        href={`/api/files.php?download=${f.id}`}
                        className="text-blue-600 hover:underline truncate"
                        download
                      >
                        {f.original_name}
                      </a>
                      <span className="text-xs text-gray-400 ml-2">
                        {(f.file_size / 1024).toFixed(1)} KB
                      </span>
                      <button
                        type="button"
                        onClick={() => handleFileDelete(f.id)}
                        className="text-red-500 hover:text-red-700 ml-3 text-sm"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <label className="inline-block cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded">
                + Добавить файл
                <input type="file" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          )}
          <div className="col-span-full flex gap-4">
            <button type="submit" className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700">
              {editing === 'new' ? 'Добавить' : 'Сохранить'}
            </button>
            <button type="button" onClick={handleCancel} className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600">
              Отмена
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-8 mb-6 p-4 bg-white rounded-lg shadow">
        <div>
          <span className="text-gray-500 text-sm">Общая сумма проектов</span>
          <p className="text-xl font-bold">{projects.reduce((s, p) => s + Number(p.dogovor_cost || 0), 0).toLocaleString()} руб.</p>
        </div>
        <div>
          <span className="text-gray-500 text-sm">Постоплата</span>
          <p className="text-xl font-bold">{projects.reduce((s, p) => s + Number(p.dogovor_prib || 0), 0).toLocaleString()} руб.</p>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Название</th>
              <th className="border p-2">Клиент</th>
              <th className="border p-2">Дата</th>
              <th className="border p-2">Срок</th>
              <th className="border p-2">Сумма</th>
              <th className="border p-2">Статус</th>
              <th className="border p-2">Действия</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="border p-2">{p.project_name}</td>
                <td className="border p-2">{p.client_FIO}</td>
                <td className="border p-2">{p.dogovor_date}</td>
                <td className="border p-2">
                  <span className={`font-semibold ${isOverdue(p.dogovor_srok) ? 'text-red-600' : 'text-green-600'}`}>
                    {p.dogovor_srok}
                    {isOverdue(p.dogovor_srok) && (
                      <span className="text-red-500 text-xs ml-1">+{getOverdueDays(p.dogovor_srok)} дн.</span>
                    )}
                  </span>
                </td>
                <td className="border p-2">{p.dogovor_cost}</td>
                <td className="border p-2">{getProjectStatus(p)}</td>
                <td className="border p-2 flex gap-2">
                  <button onClick={() => handleEdit(p)} className="text-blue-600 underline">Ред.</button>
                  <button onClick={() => handleArchive(p.id)} className="text-yellow-600 underline">Архив</button>
                  <button onClick={() => handleDelete(p.id)} className="text-red-600 underline">Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

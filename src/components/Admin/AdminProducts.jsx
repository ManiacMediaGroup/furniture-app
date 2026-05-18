import { useState, useEffect, useMemo } from 'react'
import { useData } from '../../context/DataContext'

const API_BASE = '/api'

export default function AdminProducts() {
  const { state, apiAddProduct, apiUpdateProduct, apiDeleteProduct, apiAddCategory, apiUpdateCategory, apiDeleteCategory } = useData()
  const [view, setView] = useState('categories')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ tovar_name: '', tovar_kol: 0, tovar_link: '' })
  const [newCategoryName, setNewCategoryName] = useState('')
  const [editCategoryId, setEditCategoryId] = useState(null)

  useEffect(() => {
    if (selectedCategory) {
      fetch(`${API_BASE}/products.php?category_id=${selectedCategory.id}`)
        .then(r => { if (!r.ok) throw new Error('Failed'); return r.json() })
        .then(setProducts)
        .catch(() => setProducts([]))
    }
  }, [selectedCategory])

  const categoryNames = useMemo(() => {
    const map = {}
    state.categories.forEach(c => { map[c.id] = c.name })
    return map
  }, [state.categories])

  const loadProducts = () => {
    if (!selectedCategory) return
    fetch(`${API_BASE}/products.php?category_id=${selectedCategory.id}`)
      .then(r => r.json())
      .then(setProducts)
      .catch(() => setProducts([]))
  }

  const handleAddProduct = async () => {
    await apiAddProduct({ ...form, category_id: selectedCategory.id })
    setForm({ tovar_name: '', tovar_kol: 0, tovar_link: '' })
    setView('subcategories')
    loadProducts()
  }

  const handleUpdateProduct = async () => {
    await apiUpdateProduct({ ...form, category_id: selectedCategory.id })
    setEditingProduct(null)
    setForm({ tovar_name: '', tovar_kol: 0, tovar_link: '' })
    setView('subcategories')
    loadProducts()
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Удалить товар?')) return
    await apiDeleteProduct(id)
    loadProducts()
  }

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return
    await apiAddCategory({ name: newCategoryName.trim() })
    setNewCategoryName('')
  }

  const handleUpdateCategory = async (id, name) => {
    if (!name.trim()) return
    await apiUpdateCategory({ id, name: name.trim() })
    setEditCategoryId(null)
  }

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Удалить категорию? Все товары в ней останутся без категории.')) return
    await apiDeleteCategory(id)
  }

  const openCategory = (cat) => {
    setSelectedCategory(cat)
    setView('subcategories')
  }

  const goToCategories = () => {
    setSelectedCategory(null)
    setView('categories')
  }

  const openAddProduct = () => {
    setEditingProduct('new')
    setForm({ tovar_name: '', tovar_kol: 0, tovar_link: '' })
    setView('form')
  }

  const openEditProduct = (product) => {
    setEditingProduct(product.id)
    setForm({ ...product })
    setView('form')
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'tovar_kol' ? Number(value) : value
    }))
  }

  if (view === 'form') {
    return (
      <div className="admin-products">
        <button onClick={() => { setView('subcategories'); setEditingProduct(null) }} className="text-blue-600 hover:underline mb-4 inline-block">
          ← Назад к товарам
        </button>
        <h2 className="text-2xl font-semibold mb-6">
          {editingProduct === 'new' ? 'Добавить товар' : 'Редактировать товар'}
        </h2>
        <p className="text-sm text-gray-500 mb-4">Категория: {selectedCategory?.name}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            editingProduct === 'new' ? handleAddProduct() : handleUpdateProduct()
          }}
          className="bg-gray-100 p-6 rounded-lg grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl"
        >
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Название товара</span>
            <input name="tovar_name" value={form.tovar_name} onChange={handleFormChange} className="p-2 border rounded" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-700">Количество на складе</span>
            <input name="tovar_kol" type="number" value={form.tovar_kol} onChange={handleFormChange} className="p-2 border rounded" required />
          </label>
          <label className="flex flex-col gap-1 col-span-full">
            <span className="text-sm font-medium text-gray-700">Ссылка на товар</span>
            <input name="tovar_link" type="url" placeholder="https://" value={form.tovar_link} onChange={handleFormChange} className="p-2 border rounded" />
          </label>
          <div className="col-span-full flex gap-4">
            <button type="submit" className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700">
              {editingProduct === 'new' ? 'Добавить' : 'Сохранить'}
            </button>
            <button type="button" onClick={() => { setView('subcategories'); setEditingProduct(null) }} className="bg-gray-500 text-white py-2 px-6 rounded hover:bg-gray-600">
              Отмена
            </button>
          </div>
        </form>
      </div>
    )
  }

  if (view === 'subcategories' && selectedCategory) {
    return (
      <div className="admin-products">
        <div className="flex items-center gap-2 mb-6">
          <button onClick={goToCategories} className="text-blue-600 hover:underline">Категории</button>
          <span className="text-gray-400">/</span>
          <span className="font-semibold">{selectedCategory.name}</span>
        </div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Товары в категории «{selectedCategory.name}»</h2>
          <button onClick={openAddProduct} className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded">
            Добавить товар
          </button>
        </div>
        {products.length === 0 ? (
          <p className="text-gray-500">В этой категории пока нет товаров.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(p => (
              <div key={p.id} className="border rounded-xl p-6 bg-white hover:shadow-lg transition flex flex-col items-center text-center">
                <div className="text-5xl mb-3">📦</div>
                <h3 className="text-lg font-semibold mb-2">{p.tovar_name}</h3>
                <p className="text-gray-500 mb-4">Кол-во: <span className="text-2xl font-bold text-gray-800">{p.tovar_kol}</span></p>
                <div className="flex gap-3 mt-auto">
                  <button onClick={() => openEditProduct(p)} className="text-sm text-blue-600 underline">Ред.</button>
                  <button onClick={() => handleDeleteProduct(p.id)} className="text-sm text-red-600 underline">Удалить</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="admin-products">
      <h2 className="text-2xl font-semibold mb-6">Категории товаров</h2>

      <div className="bg-gray-100 p-4 rounded-lg mb-6 flex gap-4 items-end">
        <label className="flex flex-col gap-1 flex-1">
          <span className="text-sm font-medium text-gray-700">Новая категория</span>
          <input value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} placeholder="Название категории" className="p-2 border rounded" />
        </label>
        <button onClick={handleAddCategory} className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded whitespace-nowrap">
          Добавить категорию
        </button>
      </div>

      {state.categories.length === 0 ? (
        <p className="text-gray-500 mb-8">Категории пока не созданы.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
          {state.categories.map(cat => (
            <div key={cat.id} className="border rounded-xl p-6 bg-white hover:shadow-lg transition flex flex-col items-center text-center cursor-pointer" onClick={() => openCategory(cat)}>
              <div className="text-5xl mb-3">📁</div>
              <h3 className="text-lg font-semibold mb-3">{cat.name}</h3>
              <div className="flex gap-2 mt-auto" onClick={e => e.stopPropagation()}>
                {editCategoryId === cat.id ? (
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdateCategory(cat.id, e.target.name.value) }} className="flex gap-1">
                    <input name="name" defaultValue={cat.name} className="p-1 text-sm border rounded w-24" autoFocus />
                    <button type="submit" className="text-sm text-green-600 underline">OK</button>
                  </form>
                ) : (
                  <>
                    <button onClick={() => setEditCategoryId(cat.id)} className="text-sm text-blue-600 underline">Ред.</button>
                    <button onClick={() => handleDeleteCategory(cat.id)} className="text-sm text-red-600 underline">Удалить</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-2xl font-semibold mb-4">Сводная таблица товаров</h2>
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">№</th>
              <th className="border p-2">Категория</th>
              <th className="border p-2">Название</th>
              <th className="border p-2">Количество</th>
              <th className="border p-2">Ссылка</th>
            </tr>
          </thead>
          <tbody>
            {state.products.map((product, index) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{categoryNames[product.category_id] || '—'}</td>
                <td className="border p-2">{product.tovar_name}</td>
                <td className="border p-2">{product.tovar_kol}</td>
                <td className="border p-2">
                  {product.tovar_link ? (
                    <a href={product.tovar_link} className="text-blue-600 underline" target="_blank" rel="noreferrer">Ссылка</a>
                  ) : 'Нет'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

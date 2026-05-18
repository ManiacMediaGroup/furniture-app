import { useData } from '../context/DataContext'

export default function ProductsPage() {
  const { state } = useData()
  const products = state.products

  return (
    <section className="products-page">
      <h1 className="text-3xl font-bold mb-8">Сводная таблица товаров</h1>
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3 text-left">№</th>
              <th className="border p-3 text-left">Название</th>
              <th className="border p-3 text-left">Количество</th>
              <th className="border p-3 text-left">Ссылка на товар</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="border p-3">{index + 1}</td>
                <td className="border p-3">{product.tovar_name}</td>
                <td className="border p-3">{product.tovar_kol}</td>
                <td className="border p-3">
                  {product.tovar_link ? (
                    <a href={product.tovar_link} className="text-blue-600 underline" target="_blank" rel="noreferrer">
                      Ссылка
                    </a>
                  ) : (
                    'Нет'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
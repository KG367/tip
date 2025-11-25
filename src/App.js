import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const goods = [
    { id: 1, title: 'Лосось', price: 100, categories: ["Рыба"] },
    { id: 2, title: 'Курица', price: 50, categories: ["Мясо"] },
    { id: 3, title: 'Мармелад', price: 25, categories: [] },
    { id: 4, title: "Селедка", price: 90, categories: ["Рыба"] },
    { id: 5, title: "Телятина", price: 900, categories: ["Мясо"] }
  ];

  const [filters, setFilters] = useState([
    { name: "Рыба", selected: false },
    { name: "Мясо", selected: false }
  ]);

  const [filtered, setFiltered] = useState([])

  function filterGoods() {
    // Получаем массив выбранных названий фильтров
    const selectedFilters = filters
      .filter(filter => filter.selected)
      .map(filter => filter.name);

    // Если нет выбранных фильтров, возвращаем все товары
    if (selectedFilters.length === 0) {
      setFiltered(goods);
      return;
    }

    // Фильтруем товары (должны принадлежать хотя бы одной выбранной категории)
    const filteredGoods = goods.filter(item =>
      item.categories.some(category =>
        selectedFilters.includes(category)
      )
    );
    setFiltered(filteredGoods);
  }

  const switchFilter = (filt) => {
    setFilters(filters.map((e) =>
      e.name === filt ? { ...e, selected: !e.selected } : e
    ))
    filterGoods();
  }

  useEffect(() => {
    filterGoods();
  }, [filters]);

  return (
    <div className="App">
      <div className='filters'>
        {filters.map(filt =>
          <button className={filt.selected ? 'active' : 'disabled'} onClick={() => switchFilter(filt.name)}>{filt.name}</button>
        )}
      </div>
      <ul>
        {filtered.map((good) =>
          <li key={good.id}>
            <p>{good.title}</p>
            <p>{good.price}</p>
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;

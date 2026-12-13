import { useRef, useState } from 'react';

// Форма поиска — компонент с состоянием.
// Состояние хранит введённый запрос и историю поисковых запросов.
function SearchForm() {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);

  // Счётчик для уникальных ключей элементов списка истории
  const nextId = useRef(1);

  // Обработчик отправки формы написан прямо в компоненте:
  // выводит предупреждение и отменяет реальную отправку данных.
  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = query.trim();

    if (trimmed === '') {
      alert('Введите поисковый запрос.');
      return;
    }

    // Массив в состоянии не изменяем напрямую (push),
    // а создаём новый массив на основе текущего
    setHistory((previous) => [
      ...previous,
      { id: nextId.current++, text: trimmed }
    ]);

    setQuery('');
    alert('Поиск на данный момент недоступен.');
  }

  return (
    <div className="search-block">
      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          name="q"
          placeholder="Поиск по сайту"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit">Найти</button>
      </form>

      <p className="search-note">
        Запрос: <strong>{query === '' ? '—' : query}</strong>
      </p>

      {history.length > 0 && (
        <>
          <p className="search-note">
            Выполнено поисков: <strong>{history.length}</strong>
          </p>
          <ul className="search-history">
            {history.map((item) => (
              <li key={item.id}>{item.text}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default SearchForm;

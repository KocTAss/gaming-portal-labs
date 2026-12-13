// Категории статей вики-портала
const CATEGORIES = [
  'Персонажи',
  'Фракции',
  'Локации',
  'Оружие и импланты',
  'Квесты',
  'Phantom Liberty'
];

// Список категорий выводится по массиву через метод map
function CategoryList() {
  return (
    <>
      <h2>Категории</h2>
      <ul>
        {CATEGORIES.map((category) => (
          <li key={category}>{category}</li>
        ))}
      </ul>
    </>
  );
}

export default CategoryList;

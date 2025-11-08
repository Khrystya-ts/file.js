const fs = require('fs');
const data = fs.readFileSync('The-Ghost.txt', {
  encoding: 'utf-8',
  flag: 'r'
});
//Виведення файлу книги "The Ghost" від Arnold Bennett
const cleaned = data.replaceAll(',', '');

// Розбиваємо текст на окремі слова
const words = cleaned.split(/\s+/);

// Беремо перші 100 слів
const first100 = words.slice(0, 100);

// Виводимо всі слова в один рядок
console.log(first100.join(' '));

console.log('\n----------------------\n');

// Виводимо кожне слово з нового рядка
first100.forEach(word => console.log(word));

/*
Задание:
Сделать рабочий фильтр цветов.
При нажатии на один из цветов, круг с цветом - мы видим автомобиль, соответствующего цвета.
А активный цвет выделяется, за счет дополнительного CSS класса ".colorItem--active".

1. Сделать fork данного проекта к себе в аккаунт
2. Работу сдать через CodePen.

Другие изображения автомобиля:
https://webcademy.ru/files/js2020/solaris/black.png
https://webcademy.ru/files/js2020/solaris/blue.png
https://webcademy.ru/files/js2020/solaris/graphite.png
https://webcademy.ru/files/js2020/solaris/orange.png
https://webcademy.ru/files/js2020/solaris/red.png
https://webcademy.ru/files/js2020/solaris/white.png
https://webcademy.ru/files/js2020/solaris/white-pure.png
*/

// Алгоритм решения задачи

// 1. Найти на странице "действующие" элементы (с котормыми будет происходить взаимодействие)
const img = document.querySelector('#imgHolder img');
const buttons = document.querySelectorAll('.colorItem');

// 2. Отслеживаем пользовательские события
buttons.forEach(function (button) {
  button.addEventListener('click', function (event) {

    // 3. Пишем "действия" которые сработают на действия пользователя

    // Получаем имя файла из data атрибута, 'blue.png'
    const fileName = event.target.dataset.file;

    // Формируем новое значение для атрибута src = путь к директории + имя файла
    const newSrc = `https://webcademy.ru/files/js2020/solaris/${fileName}`;

    // Устанавливаем новое значение для атрибута src у изображения с авто
    img.src = newSrc;
    
      // Убираем активный класс у "прошлой активной кнопки"
      const prevActiveButton = document.querySelector('.colorItem--active');
      prevActiveButton.classList.remove('colorItem--active');

      // Кнопка по которой произошёл клик - Делаем её активной, добавляем класс colorItem--active
      event.target.classList.add('colorItem--active');
    })
});
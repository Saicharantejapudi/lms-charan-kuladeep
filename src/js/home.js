'use strict';
let check;

document.addEventListener('DOMContentLoaded', function () {
  let data = {
    books: [{ Name: 'The Lord of the Rings: The Two Towers', PublishedYear: '1954', Author: 'J.R.R. Tolkien', Genre: 'fantasy' },
    { Name: 'The Lord of the Rings: The Fellowship of the Ring', PublishedYear: '1954', Author: 'J.R.R. Tolkien', Genre: 'fantasy' },
    { Name: 'Harry Potter and the Sorcerer`s Stone', PublishedYear: '1997', Author: 'J.K. Rowling', Genre: 'fantasy' },
    { Name: 'Harry Potter and the Chamber of Secrets', PublishedYear: '1998', Author: 'J.K. Rowling', Genre: 'fantasy' },
    { Name: '1984', PublishedYear: '1949', Author: 'George Orwell', Genre: 'history' },
    { Name: ' Animal Farm ', PublishedYear: '1945', Author: 'George Orwell', Genre: 'history' },
    { Name: ' Don Quixote', PublishedYear: '1605', Author: 'Miguel de Cervantes', Genre: 'comedy' },
    { Name: ' The Three Musketeers ', PublishedYear: '1844', Author: 'Alexandre Dumas ', Genre: 'Adventure' },
    { Name: ' The Count of Monte Cristo', PublishedYear: '1844', Author: 'Alexandre Dumas ', Genre: 'Adventure' }]
  };

  const container = document.getElementById('container');
  const form = document.querySelector('form');
  form.style.display = 'none';
  submiter(data, container);
  const addBook = document.querySelector('#addBook');
  addBook.addEventListener('click', () => { addNewBook(container, form, data) });
});

const addNewBook = (container, form, data) => {
  container.style.display = 'none';
  form.style.display = 'block';
  const name = document.querySelector('#name');
  const publishedYear = document.querySelector('#publishyear');
  const genre = document.querySelector('#genre');
  const author = document.querySelector('#author');
  const submit = document.querySelector('#submitbutton');
  check = true;
  submit.addEventListener('click', () => { addedTheBook(form, container, author, name, publishedYear, genre, data) });
};
const addedTheBook = (form, container, author, name, publishedYear, genre, data) => {
  if (check) {
    check = false;
    event.preventDefault();
    const temp = { Name: name.value, PublishedYear: publishedYear.value, Author: author.value, Genre: genre.value };
    console.log(temp);
    data.books.push(temp);
    submiter(data, container);
    container.style.display = 'block';
    form.style.display = 'none';
  }
};

const submiter = function (data, container) {
  container.innerText = '';
  console.log(container);
  const keys = Object.keys(data);
  for (let index = 0; index < data[keys].length; index++) {
    const books = data[keys][index];
    const content = document.createElement('div');
    content.className = 'content';
    let tempKeys = Object.keys(books);
    for (const element of tempKeys) {
      let text = books[element];
      const pTag = document.createElement('p');
      pTag.innerText = element + ' : ' + text;
      content.append(pTag);
      content.style.border = '2px solid black';
    }
    container.append(content);
  }
  document.body.append(container);
  container.style.display = 'flex';
};

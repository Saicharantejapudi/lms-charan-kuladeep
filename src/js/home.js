'use strict';


document.addEventListener('DOMContentLoaded', function () {
  const books = {
    book: [{ Name : 'The Lord of the Rings: The Two Towers', PublishedYear: '1954', Author: 'J.R.R. Tolkien', Genre: 'fantasy' },
    { Name : 'The Lord of the Rings: The Fellowship of the Ring', PublishedYear: '1954', Author: 'J.R.R. Tolkien', Genre: 'fantasy' },
    { Name : 'Harry Potter and the Sorcerer`s Stone', PublishedYear: '1997', Author: 'J.K. Rowling', Genre: 'fantasy' },
    { Name : 'Harry Potter and the Chamber of Secrets', PublishedYear: '1998', Author: 'J.K. Rowling', Genre: 'fantasy' },
    { Name : '1984', PublishedYear: '1949', Author: 'George Orwell', Genre: 'history' },
    { Name : ' Animal Farm ', PublishedYear: '1945', Author: 'George Orwell', Genre: 'history' },
    { Name : ' Don Quixote', PublishedYear: '1605', Author: 'Miguel de Cervantes', Genre: 'comedy' },
    { Name : ' The Three Musketeers ', PublishedYear: '1844', Author: 'Alexandre Dumas ', Genre: 'Adventure' },
    { Name : ' The Count of Monte Cristo', PublishedYear: '1844', Author: 'Alexandre Dumas ', Genre: 'Adventure' }]
  };

  const container = document.getElementById('container');
  submiter(books, container);
  const addBook = document.querySelector('#addBook');
  addBook.addEventListener('click', addNewBook );
});

const addNewBook = () =>{
  
};

const submiter = function (books, container) {
  const keys = Object.keys(books);
  for (let index = 0; index < books[keys].length; index++) {
    const book = books[keys][index];
    const content = document.createElement('div');
    content.className = 'content';
    let tempKeys = Object.keys(book);
    for (const element of tempKeys) {
      let text = book[element];
      const pTag = document.createElement('p');
      pTag.innerText = element + ' : ' + text;
      content.append(pTag);
      content.style.border = '2px solid black';
    }
    container.append(content);
  }
  document.body.append(container);
};

'use strict';


document.addEventListener('DOMContentLoaded', function () {
  const books = {
    book :[{ name: 'The Lord of the Rings: The Two Towers', publishedYear: '1954', author: 'J.R.R. Tolkien', genre: 'fantasy'},
      { name: 'The Lord of the Rings: The Fellowship of the Ring', publishedYear: '1954', author: 'J.R.R. Tolkien', genre: 'fantasy'},
      { name: 'Harry Potter and the Sorcerer`s Stone', publishedYear: '1997', author: 'J.K. Rowling',genre: 'fantasy' },
      { name: 'Harry Potter and the Chamber of Secrets', publishedYear: '1998', author: 'J.K. Rowling',genre: 'fantasy' },
      { name: '1984', publishedYear: '1949', author: 'George Orwell',genre: 'history' },
      { name: ' Animal Farm ', publishedYear: '1945', author: 'George Orwell',genre: 'history' },
      { name: ' Don Quixote', publishedYear: '1605', author: 'Miguel de Cervantes',genre: 'comedy' },
      { name: ' The Three Musketeers ', publishedYear: '1844', author: 'Alexandre Dumas ',genre: 'Adventure' },
      { name: ' The Count of Monte Cristo', publishedYear: '1844', author: 'Alexandre Dumas ',genre: 'Adventure' }]
    };

  const container = document.createElement('div');
    submiter(books, container);
});

const submiter = function (books, container) {

  const keys = Object.keys(books);
  for(let index = 0; index <books[keys].length;index++) {

   const book = books[keys][index];
   const content = document.createElement('div');
     content.className = 'content';
   let tempKeys = Object.keys(book);

   for (const element of tempKeys) {
    let text = book[element];
    console.log(text)
    const pTag = document.createElement('p');
    pTag.innerText = element + ' : ' + text ;
         content.append(pTag);
         content.style.border = '2px solid black';
   }
   container.append(content)
  }
      document.body.append(container)
    }

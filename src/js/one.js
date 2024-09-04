'use strict';
document.addEventListener('DOMContentLoaded', function () {
  const books = {
    fantasy: [{ name: 'The Lord of the Rings: The Two Towers', publishedYear: '1954', author: 'J.R.R. Tolkien' },
    { name: 'The Lord of the Rings: The Fellowship of the Ring', publishedYear: '1954', author: 'J.R.R. Tolkien' },
    { name: 'Harry Potter and the Sorcerer`s Stone', publishedYear: '1997', author: 'J.K. Rowling' },
    { name: 'Harry Potter and the Chamber of Secrets', publishedYear: '1998', author: 'J.K. Rowling' }],
    history: [{ name: '1984', publishedYear: '1949', author: 'George Orwell' },
    { name: ' Animal Farm ', publishedYear: '1945', author: 'George Orwell' }],
    comedy: [{ name: ' Don Quixote', publishedYear: '1605', author: 'Miguel de Cervantes' }],
    adventure: [{ name: ' The Three Musketeers ', publishedYear: '1844', author: 'Alexandre Dumas ' },
    { name: ' The Count of Monte Cristo', publishedYear: '1844', author: 'Alexandre Dumas ' },
    { name: ' Treasure Island ', publishedYear: '1883 ', author: 'Robert Louis Stevenson ' }
    ]
  };
  const container = document.createElement('div');
  const submit = document.getElementById('submit');
  submit.addEventListener('click', () => { submiter(books, container) });


});
const submiter = function (books, container) {
 
  const search = document.querySelector('#search');
  container.innerText = '';

  const value = search.value;
  const keys = Object.keys(books);
  for (const element of keys) {
    if (value === element) {
      for (let index = 0; index < books[value].length; index++) {
        const tempKeys = Object.keys(books[value][index]);
        const content = document.createElement('div');
       // console.log(books[value][index][source]);
        content.className = 'content';
        for (const tempValues of tempKeys) {
          let text = books[value][index][tempValues];
          const pTag = document.createElement('p');
          //const img = document.createElement('img');
          //console.log(img.src)
          pTag.innerText = tempValues+' : '+ text;
          content.append(pTag)
          content.style.border = '2px solid black';
        
        }
        container.append(content)
      }
      document.body.append(container)
    }
  }
};

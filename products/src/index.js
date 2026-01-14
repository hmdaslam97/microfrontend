// To run this file in terminal type 'npm run start'
// To check o/p in browser hit 'http://localhost:8081/main.js'
// To check below console o/p of the products  visit 'http://localhost:8081' and check browser console
import faker from 'faker'

let products = ''

for(let i=0; i<5; i++){
  const name = faker.commerce.productName();
  products += `<div>${name}</div>`
}

// Rendering the html string in the below element.
document.querySelector('#dev-products').innerHTML = products;


const url = require('url');

const address = 'https://www.example.com/products? category = books & price =low';
const parsedurl = url.parse(address,true);

console.log('Host:' ,parsedurl.host);
console.log('Pathname:',parsedurl.pathname);
console.log('Query Parameters:',parsedurl.query);
const fetch = require('node-fetch');
fetch('https://api.openai.com/v1/models')
  .then(res => res.json())
  .then(data => console.log('Success:', data))
  .catch(err => console.error('Fetch error:', err));
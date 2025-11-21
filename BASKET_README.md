# Basket API Server

## Overview
This project includes a local web server that provides an API endpoint to retrieve basket data.

## Getting Started

Use Node version 16 or greater.

### Install Dependencies
```bash
npm install
```

### Start the Server
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Get Basket Data
- **URL:** `http://localhost:3000/api/basket`
- **Method:** `GET`
- **Response:** JSON array of basket items

#### Example Response:
```json
[
  {
    "product": "Banana",
    "price": 67,
    "quantity": 3
  },
  {
    "product": "Apple",
    "price": 52,
    "quantity": 2
  }
]
```

### Health Check
- **URL:** `http://localhost:3000/health`
- **Method:** `GET`
- **Response:** `{"status": "ok"}`

## Using in Your Web App

You can call the basket API from your web app using fetch:

```javascript
// Fetch basket data
fetch('http://localhost:3000/api/basket')
  .then(response => response.json())
  .then(data => {
    console.log('Basket items:', data);
    // Use the basket data in your app
  })
  .catch(error => {
    console.error('Error fetching basket:', error);
  });
```

Or with async/await:

```javascript
async function getBasket() {
  try {
    const response = await fetch('http://localhost:3000/api/basket');
    const basket = await response.json();
    console.log('Basket items:', basket);
    return basket;
  } catch (error) {
    console.error('Error fetching basket:', error);
  }
}
```

## Features
- CORS enabled for cross-origin requests
- JSON response format
- Error handling
- Health check endpoint


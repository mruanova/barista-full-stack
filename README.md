# Barista-Matic

Barista-Matic is a small coffee-shop inventory and sales app. It lists available drinks, checks their ingredient stock, lets a cashier sell a drink, and lets staff restock ingredients.

**Live demo:** [barista-matic.s3-website-us-west-2.amazonaws.com](http://barista-matic.s3-website-us-west-2.amazonaws.com/)

## Technology

- React and TypeScript, built with Create React App
- Material UI (`@mui/material`)
- Axios for API requests
- AWS Lambda, API Gateway, and DynamoDB for the backend

## Run locally

Requirements: Node.js and Yarn Classic (1.x).

```sh
npm install -g yarn
yarn install
yarn start
```

The development server opens at [http://localhost:3000](http://localhost:3000). The frontend uses the API Gateway URL configured in `src/constants/API.ts`; local development therefore uses that configured backend unless you change the URL.

## Scripts

| Command | Description |
| --- | --- |
| `yarn start` | Start the development server |
| `yarn test --watchAll=false` | Run tests once |
| `yarn build` | Create a production build in `build/` |

## Project layout

- `src/scenes/` — drink sales, inventory, and ingredient restocking screens
- `src/services/` — Axios clients for the drinks and items APIs
- `src/interfaces/` — TypeScript models for drinks, ingredients, and inventory items
- `src/constants/API.ts` — API Gateway base URL used by the frontend
- `src/lambda/` — Lambda handlers for reading and writing drinks and items

The Lambda handlers use the DynamoDB tables `items` and `drinks` in `us-west-2`. This repository contains the handler source, but no AWS infrastructure or deployment configuration.

## API and data

The frontend sends `GET` and `PUT` requests to `/items` and `/drinks`. The read handlers return DynamoDB scan results; the write handlers store the submitted record.

An inventory item has this shape:

```json
{
  "id": 0,
  "name": "coffee",
  "units": 7,
  "cost": 0.75
}
```

A drink has a list of ingredient references:

```json
{
  "id": 0,
  "name": "Coffee",
  "ingredients": [
    { "itemId": 0, "units": 3 },
    { "itemId": 3, "units": 1 }
  ],
  "cost": 0,
  "receipt": "",
  "cashier": "",
  "timestamp": ""
}
```

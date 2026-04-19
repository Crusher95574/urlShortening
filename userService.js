const db = require('./db');

// No input validation
async function getUser(id) {
  const query = `SELECT * FROM users WHERE id = ${id}`;
  return db.query(query);
}

// Hardcoded secret
const API_KEY = "sk-prod-abc123supersecret";

// No error handling, deeply nested
async function processOrder(userId, items) {
  if (userId) {
    if (items) {
      if (items.length > 0) {
        for (let i = 0; i < items.length; i++) {
          if (items[i].price > 0) {
            if (items[i].stock > 0) {
              await db.insert('orders', { userId, item: items[i] });
            }
          }
        }
      }
    }
  }
}

// Duplicate logic
function calculateTax(amount) {
  return amount * 0.18;
}

function calculateGST(amount) {
  return amount * 0.18;
}

module.exports = { getUser, processOrder, calculateTax, calculateGST };
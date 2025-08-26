const fs = require('fs');
const path = require('path');

// Load card base data
const cardBase = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../assets/cardbase.json'), 'utf-8')
);

function getBandeira(cardNumber) {
  cardNumber = cardNumber.replace(/\D/g, ''); // Remove non-digits

  // Visa: starts with 4
  if (/^4/.test(cardNumber)) return 'Visa';

  // Mastercard: 51-55 or 2221-2720
  if (
    (/^5[1-5]/.test(cardNumber)) ||
    (/^222[1-9]/.test(cardNumber)) ||
    (/^22[3-9][0-9]/.test(cardNumber)) ||
    (/^2[3-6][0-9]{2}/.test(cardNumber)) ||
    (/^27[01][0-9]/.test(cardNumber)) ||
    (/^2720/.test(cardNumber))
  ) return 'Mastercard';

  // Elo: several specific prefixes
  if (
    /^(4011|4312|4389|4514|4576|5041|5066|5090|6277|6362|6363)/.test(cardNumber)
  ) return 'Elo';

  // American Express: 34 or 37
  if (/^3[47]/.test(cardNumber)) return 'American Express';

  // Discover: 6011, 65, 644-649
  if (
    /^6011/.test(cardNumber) ||
    /^65/.test(cardNumber) ||
    /^64[4-9]/.test(cardNumber)
  ) return 'Discover';

  // Hipercard: 6062, 3841
  if (/^(6062|3841)/.test(cardNumber)) return 'Hipercard';

  return null; // Not found
}

// Example usage:
const cardNumber = '4011123456789012';
console.log(getBandeira(cardNumber)); // Output: Discover

module.exports = { getBandeira };
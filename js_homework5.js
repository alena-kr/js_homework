
var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн",
  
  // загальна вартість послуг
  price: function () {
    let sum = 0;

    for (let key in this) {
      if (typeof this[key] === "string") {
        sum += parseInt(this[key]);
      }
    }

    return sum + " грн";
  },

  // знаходимо мінімальну ціну
  minPrice: function () {
    let prices = [];

    for (let key in this) {
      if (typeof this[key] === "string") {
        prices.push(parseInt(this[key]));
      }
    }

    return Math.min(...prices) + " грн";
  },

  // знаходимо максимальну ціну
  maxPrice: function () {
    let prices = [];

    for (let key in this) {
      if (typeof this[key] === "string") {
        prices.push(parseInt(this[key]));
      }
    }

    return Math.max(...prices) + " грн";
  }
};

// додавання нової послуги
services["Розбити скло"] = "200 грн";

// перевірка
console.log(services.price());     // 440 грн
console.log(services.minPrice());  // 60 грн
console.log(services.maxPrice());  // 200 грн
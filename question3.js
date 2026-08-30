let pricePerTenGram = 376180;    
let tolaInGrams = 11.667;       
      let totalTola = 14;               
let zakatRate = 2.5;             

let pricePerGram = pricePerTenGram / 10;       
let totalGrams = totalTola * tolaInGrams;       
let totalValue = totalGrams * pricePerGram;    
let zakat = (totalValue * zakatRate) / 100;     

console.log("Total Value: " + totalValue);
console.log("Zakat: " + zakat.toFixed(2));      
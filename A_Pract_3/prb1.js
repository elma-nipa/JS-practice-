function  newPrice(currentPrice, discount){
  if(typeof currentPrice !=="number" || discount<0 || discount>100 || typeof discount!=="number")
  {
    return "Invalid";
  }
  let total_discount=(currentPrice*discount)/100;
  let newPrice=currentPrice-total_discount;
  let result=newPrice.toFixed(3);
  return result;
}

console.log(newPrice(true,"10"));
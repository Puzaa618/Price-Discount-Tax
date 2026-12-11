function calculateDiscount(price, discountPercent)                   // --> Discount %
{
    return (price * discountPercent) / 100;                          
}
function calculateTax(priceAfterDiscount, taxPercent)
{
    return priceAfterDiscount * (taxPercent / 100);
}
function calculateFinalPrice(price, discountPercent, taxPercent)
{
    const priceAfterDiscount = price - calculateDiscount(price, discountPercent);
    const tax = calculateTax(priceAfterDiscount, taxPercent);
    return priceAfterDiscount + tax;
}


function createPriceSummary(price, discountPercent, taxPercent)
{
    const priceAfterDiscount = price - calculateDiscount(price, discountPercent);
    const tax = calculateTax(priceAfterDiscount, taxPercent);
    const finalPrice = calculateFinalPrice(price, discountPercent, taxPercent);

    const object = {price: "RM " + price, discount: discountPercent + "%", tax: "RM " + tax, finalPrice: "RM " + finalPrice};

    if(discountPercent === 0)
        {
            object.discount = "No discount apllied";
        }
    else if(discountPercent < 0)
        {
            throw new Error("Discount cant be negative!");
        }

    return object;
}

console.log(createPriceSummary(100, 20, 10));
console.log(createPriceSummary(200, 25, 5));
console.log(createPriceSummary(50, 0, 10));
console.log(createPriceSummary(50, -10, 10)); // Additional with negative discount condition

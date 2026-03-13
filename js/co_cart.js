"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 13
   Review Assigment

   Shopping Cart Form Script
   
   Author: Lukas Haupt
   Date:   3/13/26
   
   Filename: co_cart.js
   
   Function List
   =============
   
   calcCart()
      Calculates the cost of the customer order
      
   formatNumber(val, decimals)
      Format a numeric value, val, using the local
      numeric format to the number of decimal
      places specified by decimals
      
   formatUSACurrency(val)
      Formats val as U.S.A. currency
   
*/ 

window.addEventListener("load", function() {

   // Calculate the cost of the order
   calcCart();

   document.forms.cart.elements.modelQty.onchange = calcCart;

   var shippingOptions = document.querySelectorAll('input[name="shipping"]');
   for (var i = 0; i < shippingOptions.length; i++) {
      shippingOptions[i].onclick = calcCart;
   }

});

function calcCart() {

   var orderForm = document.forms.cart;

   // Calculate the initial cost of the order
   var modelCost = orderForm.elements.modelCost.value;

   var qtyIndex = orderForm.elements.modelQty.selectedIndex;
   var quantity = orderForm.elements.modelQty[qtyIndex].value;

   // Initial cost = model cost X quantity
   var initialCost =modelCost*quantity;

   orderForm.elements.orderCost.value = formatUSCurrency(initialCost)

   var shippingCost = orderForm.querySelector('input[name="shipping"]:checked').value*quantity
   orderForm.elements.shippingCost.value = formatNumber(shippingCost, 2);

   // Calculate the order subtotal
   orderForm.elements.subTotal.value =  formatNumber(initialCost + shippingCost, 2);

   // Calculate the sales tax
   var salesTax = 0.05*(initialCost + shippingCost);
   orderForm.elements.salesTax.value = formatNumber(salesTax, 2);

   // Calculate the total cost
   var cartTotal = initialCost + shippingCost + salesTax
   orderForm.elements.cartTotal.value = formatUSCurrency(cartTotal);

   // Store the order details
   orderForm.elements.shippingType.value = document.querySelector('input[name="shipping"]:checked').nextSibling.nodeValue;

}






function formatNumber(val, decimals) {
   return val.toLocaleString(undefined, {minimumFractionDigits: decimals, 
                                         maximumFractionDigits: decimals});
}

function formatUSCurrency(val) {
   return val.toLocaleString('en-US', {style: "currency", currency: "USD"} );
}

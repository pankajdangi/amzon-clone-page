import {products, getproduct} from '../../data/products.js';
import {cart, calculateCartQuantity, saveToStorage } from '../../data/cart.js';
import {getDeliveryOption} from '../../data/deliveryOption.js';
import formatCurrency from '../utils/money.js';
import {addOrder, orders} from '../../data/orders.js';

export function renderPaymentSummary() {
    let productPriceCents = 0;
    let shippingPriceCents = 0;
    cart.forEach((cartItem)=>{
        const product = getproduct(cartItem.productId);
        productPriceCents += product.priceCents*cartItem.quantity;

        const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents += deliveryOption.priceCents; 
    });
  
    const totalBeforeTaxCents = productPriceCents+shippingPriceCents;
    const taxCents = (productPriceCents+shippingPriceCents)/10;
    const orderTotalCents = totalBeforeTaxCents+taxCents;

    const paymentSummaryHtml = `
    
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${calculateCartQuantity()}):</div>
            <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
              <div class="payment-summary-money
              js-payment-summary-shipping">
                $${formatCurrency(shippingPriceCents)}
              </div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money
            js-payment-summary-total">
            $${formatCurrency(orderTotalCents)}</div>
          </div>

          <button class="place-order-button button-primary
          js-place-order">
            Place your order
          </button>
    `

    document.querySelector('.payment-summary-js')
        .innerHTML = paymentSummaryHtml;

    if(cart.length === 0){
      const placeOrderButton =  document.querySelector('.js-place-order');
      placeOrderButton.classList.add('place-order-button-disabled');
    }

    if(cart.length > 0){
    document.querySelector('.js-place-order')
        .addEventListener('click', async ()=>{
          
          try{
             const response = await fetch('https://supersimplebackend.dev/orders', {
            method: 'POST',
            headers: {
              'Content-Type' : 'application/json'
            },
            body: JSON.stringify({
              cart : cart 
            })
          });

          if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
          }

          const order = await response.json();
          addOrder(order);

          cart.length = 0;
          saveToStorage();

          window.location.href = 'orders.html';

          } catch (error) {
            console.log('Unexpected error. Try again later.');
          }
        });
     }
}

import {cart, 
    removeFromCart,
    calculateCartQuantity,
    updateItemQuantity,
    updateDeliveryOption,
    getCurrentQuantity } from "../../data/cart.js";
  import {products, getproduct} from "../../data/products.js";
  import formatCurrency from "../utils/money.js";
  import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from "../../data/deliveryOption.js";
  import {renderPaymentSummary} from "./paymentSummary.js";
  import {renderCheckoutHeader} from "./checkoutHeader.js" 
  
  
export function renderOrderSummary(){
      let cartItemHTML= cart.length === 0 ? `
      <div data-testid="empty-cart-message">
        Your cart is empty.
      </div>
      <a class="button-primary view-products-link" href="amazon.html" data-testid="view-products-link">
        View products
      </a>
      ` : '';
  
      cart.forEach(cartItem =>{
  
        const productId = cartItem.productId;
        const matchingProduct = getproduct(productId);
  
        const deliveryOptionId = cartItem.deliveryOptionId;
        let deliveryOption = getDeliveryOption(deliveryOptionId);
  
        const dataString = calculateDeliveryDate(deliveryOption);
      
      cartItemHTML +=
        `
        <div class="cart-item-container
         js-cart-item-container
         js-cart-item-container-${cartItem.productId}">
          <div class="delivery-date">
            Delivery date: ${dataString}
          </div>
      
          <div class="cart-item-details-grid">
            <img class="product-image"
              src="${matchingProduct.image}">
      
            <div class="cart-item-details">
              <div class="product-name
               js-product-name-${matchingProduct.id}">
                ${matchingProduct.name}
              </div>
              <div class="product-price
               js-product-price-${matchingProduct.id}">
                ${matchingProduct.getPrice()}
              </div>
              <div class="product-quantity
               js-product-quantity-${matchingProduct.id}">
                <span>
                  Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary js-update-link
                 "
                data-product-id = "${cartItem.productId}">
                  Update
                </span>
                <input type="number" min="0" max="1000" step="1" class="quantity-input js-quantity-input-${cartItem.productId}">
                <span class="save-quantity-link link-primary js-save-link"
                data-product-id = "${cartItem.productId}">
                save
                </span>
                <span class="delete-quantity-link link-primary js-delete-link
                 js-delete-link-${cartItem.productId}"
                data-product-id = "${cartItem.productId}">
                  Delete
                </span>
              </div>
            </div>
      
            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionHtml(cartItem)}
            </div>
          </div>
        </div>
      `;
      });

      // updateCartQuantity();
  
  
      function deliveryOptionHtml (cartItem) {
        let html = '';
        deliveryOptions.forEach((deliveryOption) =>{
          const dataString = calculateDeliveryDate(deliveryOption);
  
          const priceString = deliveryOption.priceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.priceCents)} -`;
  
          const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
  
          html += 
          `
          <div class="delivery-option js-delivery-option
           js-delivery-option-${cartItem.productId}-${deliveryOption.id}"
            data-product-id = "${cartItem.productId}"
            data-delivery-option-id = "${deliveryOption.id}" >
                <input type="radio"
                  ${isChecked ? 'checked' : ''}
                  class="delivery-option-input
                  js-delivery-option-input-${cartItem.productId}-${deliveryOption.id}"
                  name="delivery-option-${cartItem.productId}">
                <div>
                  <div class="delivery-option-date">
                    ${dataString}
                  </div>
                  <div class="delivery-option-price">
                    ${priceString} Shipping
                  </div>
                </div>
              </div>
          `
        });
        return html;
      }
  
      function updateCartQuantity(){
        const cartQauntity = calculateCartQuantity();
      
      // document.querySelector(".js-return-to-home-link")
      //     .innerHTML = `${cartQauntity} items`;
      }
      
      document.querySelector(".js-order-summary")
      .innerHTML = cartItemHTML
  
      document.querySelectorAll(".js-delete-link")
        .forEach(link=>{
        link.addEventListener("click", ()=>{
            const {productId} = link.dataset;
            removeFromCart(productId);
            
            // const container = document.querySelector(`.js-cart-item-container-${productId}`);
            // container.remove();

            renderCheckoutHeader();
            // updateCartQuantity();
            renderOrderSummary();
            renderPaymentSummary();
        });
      });
  
      document.querySelectorAll('.js-update-link')
      .forEach((link) => {
        link.addEventListener('click', () => {
          const {productId} = link.dataset;
  
          const container = document.querySelector(
            `.js-cart-item-container-${productId}`
          );
          container.classList.add('is-editing-quantity');
        });
      });
  
      document.querySelectorAll('.js-save-link')
      .forEach((link) => {
        link.addEventListener('click', () => {
          const {productId} = link.dataset;
  
      //  quantityInput.value = getCurrentQuantity(productId).quantity;

      const quantityInput = document.querySelector(
        `.js-quantity-input-${productId}`
      );

      const newQuantity = Number(quantityInput.value);
  
      console.log(newQuantity);
      if (newQuantity < 0 || newQuantity >= 1000) {
        alert('Quantity must be at least 0 and less than 1000');
        return;
      }
      updateItemQuantity(productId, newQuantity);
  
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.remove('is-editing-quantity');
  
      // const quantityLabel = document.querySelector(
      //   `.js-quantity-label-${productId}`
      // );
      // quantityLabel.innerHTML = newQuantity;
  
      // updateCartQuantity();
      renderCheckoutHeader();
      renderOrderSummary();
      renderPaymentSummary();
    });
    });
  
      document.querySelectorAll('.js-delivery-option')
          .forEach((Item)=>{
            Item.addEventListener('click', ()=>{
              const {productId, deliveryOptionId} = Item.dataset;
              updateDeliveryOption(productId, deliveryOptionId);
              renderOrderSummary();
              renderPaymentSummary();
            });
          });
  }
  

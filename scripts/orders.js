import { cart, addToCart, calculateCartQuantity } from '../data/cart.js';
import {orders} from '../data/orders.js';
import {getproduct, loadProductsFetch} from '../data/products.js';
import formatCurrency from './utils/money.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

renderOrdersPage();

async function renderOrdersPage(){
     
    await loadProductsFetch();

    let orderHtml = '';

    orders.forEach((order)=>{

        const orderTimeString = dayjs(order.orderTime).format('MMMM D');

        orderHtml += `
             <div class="order-container">
                <div class="order-header">
                <div class="order-header-left-section">
                    <div class="order-date">
                    <div class="order-header-label">Order Placed:</div>
                    <div>${orderTimeString}</div>
                    </div>
                    <div class="order-total">
                    <div class="order-header-label">Total:</div>
                    <div>$${formatCurrency(order.totalCostCents)}</div>
                    </div>
                </div>

                <div class="order-header-right-section">
                    <div class="order-header-label">Order ID:</div>
                    <div>${order.id}</div>
                </div>
                </div>

                <div class="order-details-grid">
                    ${getOrderGridDetails(order)}
                </div>
            </div>
        `
    });



    function getOrderGridDetails(order){
        let orderDetailsHtml = '';

        order.products.forEach((orderProduct)=>{
            
            const matchingProduct = getproduct(orderProduct.productId);
            const arrivingTimeString = dayjs(orderProduct.estimatedDeliveryTime).format('MMMM D');

            orderDetailsHtml += `
                <div class="product-image-container">
                <img src="${matchingProduct.image}">
                </div>

                <div class="product-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-delivery-date">
                    Arriving on: ${arrivingTimeString}
                </div>
                <div class="product-quantity">
                    Quantity: ${orderProduct.quantity}
                </div>
                <button class="buy-again-button button-primary js-buy-again"
                data-product-id="${matchingProduct.id}" >
                    <img class="buy-again-icon" src="images/icons/buy-again.png">
                    <span class="buy-again-message">Buy it again</span>
                </button>
                </div>

                <div class="product-actions">
                <a href="tracking.html?orderId=${order.id}&productId=${orderProduct.productId}">
                    <button class="track-package-button button-secondary">
                    Track package
                    </button>
                </a>
                </div>
            `
        });

        return orderDetailsHtml;
    }

    document.querySelector('.js-orders-grid')
        .innerHTML = orderHtml;

    document.querySelectorAll('.js-buy-again')
        .forEach(button=> {
            button.addEventListener('click', ()=>{
                const {productId} = button.dataset;
                addToCart(productId,1);

                button.innerHTML = 'Added';

                setTimeout(()=>{
                    button.innerHTML = `
                        <img class="buy-again-icon" src="images/icons/buy-again.png">
                        <span class="buy-again-message">Buy it again</span>
                    `
                }, 1000);

                renderOrdersPage();
            })
        });
    
        document.querySelector('.js-cart-quantity')
        .innerHTML = `${calculateCartQuantity()}`

        document.querySelector('.js-search-button')
            .addEventListener('click', ()=>{
                const search = document.querySelector('.js-search-bar').value;
                window.location.href = `amazon.html?search=${search}`;
            });

    document.addEventListener('keydown', (event)=>{
                if(event.key === 'Enter'){
                  const search = document.querySelector('.js-search-bar').value;
                  window.location.href = `amazon.html?search=${search}`;
                }
            });
}
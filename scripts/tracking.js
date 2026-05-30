import { orders } from '../data/orders.js';
import { calculateCartQuantity } from '../data/cart.js';
import { getproduct, loadProductsFetch } from '../data/products.js';
import { getOrder } from '../data/orders.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

renderTrackingPage();

async function renderTrackingPage(){
    await loadProductsFetch();

    const url = new URL(window.location.href);
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');

    const order = getOrder(orderId);
    const matchingProduct = getproduct(productId);

    const orderedProduct = order.products.find(product=>{
            return product.productId === productId; 
        });

    const currentTime = dayjs();
    const orderTime = dayjs(order.orderTime);
    const deliveryTime = dayjs(orderedProduct.estimatedDeliveryTime);
    let percentProgress = ((currentTime-orderTime)/(deliveryTime-orderTime))*100;

     if(percentProgress >= 500) localStorage.removeItem('orders');

    if(percentProgress < 5) percentProgress = 5;
    if(percentProgress > 100) percentProgress = 100;

    const arrivingTimeString = dayjs(orderedProduct.estimatedDeliveryTime).format('dddd, MMMM D');

    let trackingHtml = `
        <a class="back-to-orders-link link-primary" href="orders.html">
            View all orders
        </a>

        <div class="delivery-date">
            Arriving on ${arrivingTimeString}
        </div>

        <div class="product-info">
            ${matchingProduct.name}
        </div>

        <div class="product-info">
            Quantity: ${orderedProduct.quantity}
        </div>

        <img class="product-image" src="${matchingProduct.image}">

        <div class="progress-labels-container">
            <div class="progress-label 
            ${percentProgress < 50} ? 'current status' : '' ">
            Preparing
            </div>
            <div class="progress-label
            ${percentProgress >= 50 && percentProgress < 100} ? 'current status' : '' ">
            Shipped
            </div>
            <div class="progress-label
            ${percentProgress >= 100 } ? 'current status' : '' ">
            Delivered
            </div>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar "
            style="width:${percentProgress}%;"></div>
        </div>
    `;

    document.querySelector('.js-order-tracking')
        .innerHTML = trackingHtml;

    document.querySelector('.js-cart-quantity')
        .innerText = `${calculateCartQuantity()}`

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
import {validDeliveryOption} from './deliveryOption.js';

export let cart; 

loadFromStorage();
export function loadFromStorage(){
  cart =  JSON.parse(localStorage.getItem('cart')) || [];
}

export function saveToStorage () {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart (productId,quantity) {

  // const qantitySelector = document.querySelector(`.js-qantity-selector-${productId}`);
  // const quantity = Number(qantitySelector.value);
  
  let matchingItem;
  cart.forEach( cartItem =>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });
  if(matchingItem){
    matchingItem.quantity += quantity;
  }
  else{
    cart.push(
      {
       productId,
       quantity,
       deliveryOptionId: "1"
      }
    );
  }

  saveToStorage();
}

export function removeFromCart (productId) {
  const newCart = cart.filter(item => item.productId !== productId);

  cart = newCart;
  saveToStorage();
}

export const calculateCartQuantity = () => {
  let cartQauntity = 0
  cart.forEach((cartItem)=>{
    cartQauntity += cartItem.quantity;
  });

  return cartQauntity;
}

export function getCartItemQuantity(productId){
  return cart.find(cartItem=>{
    return cartItem.productId === productId
  });
}

export function updateItemQuantity (productId, newQuantity) {
  let matchingItem;
  let index = 0;
  let matchIndex;
  cart.forEach(cartItem =>{
    if(cartItem.productId === productId){
      matchingItem = cartItem;
      matchIndex = index;
    }
    index++;
  });
  matchingItem.quantity = newQuantity;
  
  if(newQuantity === 0) cart.splice(matchIndex,1);

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId){

  if(!validDeliveryOption(deliveryOptionId)) return;
  
  let matchingItem;

  cart.forEach((cartItem)=>{
    if(cartItem.productId === productId){
      matchingItem = cartItem; 
    }
  });

  if(!matchingItem) return;
  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

export function getCurrentQuantity(productId){
  return cart.find((cartItem)=> cartItem.productId === productId);
}

export function loadCart(fun){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', ()=>{
    fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}

export async function loadCartFetch(){
  const response = await fetch('https://supersimplebackend.dev/cart');
  const text = await response.text();
  // console.log(text);
}

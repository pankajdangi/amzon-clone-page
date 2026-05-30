
function Cart(localStorageKey){
  const cart = {
      cartItems: undefined,

      loadFromStorage(){
          this.cartItems =  JSON.parse(localStorage.getItem(localStorageKey)) || [
            { 
              productId: "id1",
              quantity: 2,
              deliveryOptionId: "1"
            },
            {
              productId: "id2",
              quantity: 1,
              deliveryOptionId: "2"
            }
          ];
      },

      saveToStorage () {
          localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
      },

      addToCart (productId,quantity) {

      let matchingItem;
      this.cartItems.forEach( cartItem =>{
          if(productId === cartItem.productId){
          matchingItem = cartItem;
          }
      });
      if(matchingItem){
          matchingItem.quantity += quantity;
      }
      else{
          this.cartItems.push(
          {
              productId,
              quantity,
              deliveryOptionId: "1"
          }
          );
      }
      
      this.saveToStorage();
      },
        
      removeFromCart (productId) {
      const newCart = this.cartItems.filter(item => item.productId !== productId);
      
      this.cartItems = newCart;
      this.saveToStorage();
      },

      calculateCartQuantity() {
          let cartQauntity = 0
          this.cartItems.forEach((cartItem)=>{
            cartQauntity += cartItem.quantity;
          });
        
          return cartQauntity;
      },

      updateItemQuantity (productId, newQuantity) {
          let matchingItem;
          let index = 0;
          let matchIndex;
          this.cartItems.forEach(cartItem =>{
            if(cartItem.productId === productId){
              matchingItem = cartItem;
              matchIndex = index;
            }
            index++;
          });
          matchingItem.quantity = newQuantity;
          
          if(newQuantity === 0) this.cartItems.splice(matchIndex,1);
        
          this.saveToStorage();
        },

        updateDeliveryOption(productId, deliveryOptionId){
    
          let matchingItem;
        
          this.cartItems.forEach((cartItem)=>{
            if(cartItem.productId === productId){
              matchingItem = cartItem; 
            }
          });
        
          if(!matchingItem) return;
          matchingItem.deliveryOptionId = deliveryOptionId;
        
          this.saveToStorage();
        },

        getCurrentQuantity(productId){
          return this.cartItems.find((cartItem)=> cartItem.productId === productId);
        }
  }

  return cart;
}

const cart  = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart, businessCart);
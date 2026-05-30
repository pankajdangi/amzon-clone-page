import { addToCart, cart, loadFromStorage, removeFromCart, updateItemQuantity, updateDeliveryOption } from "../../data/cart.js";

describe('test suite: addToCart', ()=>{

    beforeEach(()=>{
        spyOn(localStorage, 'setItem');
    })

    it('add an existing product to the cart', ()=>{

        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([
            {
                productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                quantity: 1,
                deliveryOptionId: "1"
            }
            ]);
        });
        loadFromStorage();

        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 1);
        expect(cart.length).toEqual(1);
        expect(cart[0].quantity).toEqual(2);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(
            [
                {
                    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    quantity: 2,
                    deliveryOptionId: "1"
                }
                ]
        ));

    });

    it('add new product to the cart', ()=>{

        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([]);
        });
        loadFromStorage();

        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6',1);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(
            [
                {
                    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    quantity: 1,
                    deliveryOptionId: "1"
                }
                ] 
        ))
    });
});


describe('test suite: removeFromCart', ()=>{

    beforeEach(()=>{
        spyOn(localStorage, 'setItem');
        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([
                    {
                        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                        quantity: 1,
                        deliveryOptionId: "1"
                    }
                    ]);
        });

        loadFromStorage();
    });

    it('remove a product that is in the cart', ()=>{        
        
        removeFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

        expect(cart.length).toEqual(0);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    });

    it('remove a product that is not in the cart', ()=>{
        removeFromCart('id2');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    })
});


describe('update delivery option', ()=>{

    beforeEach(()=>{
        spyOn(localStorage, 'setItem');
        
        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([
                {
                    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                    quantity: 1,
                    deliveryOptionId: "1"
                }
            ]);
        });
        loadFromStorage();
    });

    it('update a deliveryoption and quantity of a product in a cart', ()=>{
        updateItemQuantity('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 2);
        updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '2');

        expect(cart[0].quantity).toEqual(2);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(2);
        expect(cart[0].deliveryOptionId).toEqual('2')
    });

    it('update a deliveryoption of a product is not in a cart', ()=>{
   
        updateDeliveryOption('does-not-exist', '3');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
        expect(cart[0].deliveryOptionId).toEqual('1');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });


    it('update a deliveryoptionId of a product is not in a deliveryOption', ()=>{
   
        updateDeliveryOption('id', 'does-not-exist');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
        expect(cart[0].deliveryOptionId).toEqual('1');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    });
});
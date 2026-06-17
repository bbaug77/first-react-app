import React, { useState } from 'react';
import './counter.css';



function Counter() {
    const [Cart, setCart] = useState({
        item: "Apple",
        price: 0.99,
        quantity: 0
    });



function addApple() {
    
    setCart(prevCart => ({
        ...prevCart,
        quantity: prevCart.quantity + 1   
    }));
}

// 1. Use a callback function to ensure you are working with the most up-to-date state.
// 2. Spread the previous state to maintain immutability.
// 3. Update the quantity and value based on the previous state.

function minusApple() {
    setCart(prevCart => ({
        ...prevCart,
        quantity: prevCart.quantity - 1
    }));
}

{ /*
    function incrementCounter() { 
        setCount(prevCount => prevCount + 1); 
    }

    function decrementCounter() {
        setCount(prevCount => prevCount - 1);
    }  */
}

    return (
        <div className='counter'>   
         {  /* <button onClick={() => setCount(count + 1)}> */ }
            <button onClick={addApple}>
            +
            </button>

            <p>{Cart.item}</p>

            <p>{Cart.quantity}</p>

            <p>{Cart.value = Cart.quantity * Cart.price}</p>

            <button onClick={minusApple}>       
            -
            </button>
        </div>
    );
}


export default Counter;
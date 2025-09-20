import React from 'react';
import './Bottle.css'

const Bottle = ({bottle,buttonHandler}) => {
    // console.log(bottle)
     const{img,name,price}=bottle;

    // const {img,name,price}=bottle;


    return (
        <div className='bottle'>
            <img src={img} alt="" />
            {/* <p>Id: {id}</p> */}
            {/* <p>Category: {category}</p> */}
            <h2>Name: {name}</h2>
            {/* <p>Seller: {seller}</p> */}
            <p style={{font:'bold'}}>price: ${price}</p>
            {/* <p>Stock: {stock}</p>
            <p>Ratings: {ratings}</p>
            <p>Shipping: {shipping}</p>  */}
            <button onClick={() => buttonHandler(bottle)}>Purchase</button>
           
        </div>
    );
};

export default Bottle;
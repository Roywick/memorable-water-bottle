import { useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import './bottles.css'
import { addToLs, getCart, removeCartLs } from "../../utlities/utilities";
import Cart from "../../cart/Cart";


const Bottles = () => {

    const [bottles,setBottles]=useState([]);

    const [cart,setCart] = useState([])

    useEffect( () => {

        fetch('/Bottle/bottles.json')
        .then( res => res.json())
        .then( data => setBottles(data));
    } ,[])

    //load cart from local storage
    useEffect(()=>{
        console.log('useEffect', bottles.length)
        if( bottles.length > 0){
            const storedCart = getCart();
        // console.log(storedCart,bottles)
         const savedCart=[];
        for(const id of storedCart){
            console.log(id)
            const bottle = bottles.find(bottle => bottle.id===id)
            if(bottle){
                savedCart.push(bottle)
            }
        }
        console.log('saved cart',savedCart)
        setCart(savedCart)

        }
    },[bottles])

    const buttonHandler = (bottle) =>{
         const newCart =[...cart,bottle]
         setCart(newCart)
         addToLs(bottle.id)
    }
//remove cart 

    const handleRemoveCart = (id)=>{

        //visual cart remove
        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart)
        //remove cart from ls storage
         removeCartLs(id)
    }


    return (
        <div>
          
           <Cart cart={cart} handleRemoveCart={handleRemoveCart}></Cart>
  <h2>Bottles Available: {bottles.length}</h2>
           <div className="bottle-con">
             {
                bottles.map(bottle => <Bottle buttonHandler={buttonHandler} key={bottle.id} bottle={bottle}></Bottle>)
            }
            
           </div>
        </div>
    );
};

export default Bottles;
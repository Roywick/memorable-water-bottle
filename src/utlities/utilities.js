
//local storage heke ekta item kuje ber kortasi jdi pai tahole object niye dibe nah pele empty object dibe
const getCart =() => {
    const storedCartString = localStorage.getItem('cart')

    if(storedCartString){
        return JSON.parse(storedCartString)
    }
    return []
}

//item store korte hole ekta array dimu eta string nibe tARPOR store korbe
const saveToCartLS = cart =>{
    const cartString = JSON.stringify(cart);
    localStorage.setItem('cart',cartString)
}

//save ekorte  chaile kare korba seta diba parameter cart take kuje ber korba already thakle ls tahole element ola ekta array dibe nah thakle empty array dibe tarpore push korba save to cart ke call korba eta save kore dibe are details jante hole module-41 er 6,7 number video deko
const addToLs = (id) =>{
    const cart =getCart();
    cart.push(id);
    saveToCartLS(cart)
}

const removeCartLs = id=>{
     
    const cart =getCart();
    const remaining =cart.filter(idx => idx !== id)
    saveToCartLS(remaining)

}
export {addToLs,getCart,removeCartLs}
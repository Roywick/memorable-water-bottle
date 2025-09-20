
import './cart.css'
import PropTypes from 'prop-types';

const Cart = ({cart,handleRemoveCart}) => {
    return (
        <div>
             <h2>Bottle Purchase: {cart.length}</h2>
             <div className="cart-con">
                {
                    cart.map(bottle => <div>
                        <img src={bottle.img}></img>
                        <button onClick={()=>handleRemoveCart(bottle.id)}>Remove</button>
                    </div>)
                }
             </div>
        </div>
    );
};

Cart.propTypes= {
    cart: PropTypes.array.isRequired,
    handleRemoveCart: PropTypes.func.isRequired
}
export default Cart;
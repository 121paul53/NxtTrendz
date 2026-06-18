import Header from '../Header'
import CartListView from '../CartListView'

import CartContext from '../../context/CartContext'
import EmptyCartView from '../EmptyCartView'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value
      const showEmptyView = cartList.length === 0
      const onClearCart = () => {
        removeAllCartItems()
      }
      const computeTotalprice = () => {
        let totalPrice = 0
        for (const i of cartList) {
          totalPrice = totalPrice + i.price * i.quantity
        }
        return totalPrice
      }
      return (
        <>
          <Header />
          <div className="cart-container">
            {showEmptyView ? (
              <EmptyCartView />
            ) : (
              <div className="cart-content-container">
                <h1 className="cart-heading">My Cart</h1>
                <button
                  type="button"
                  className="remove-all-button"
                  onClick={onClearCart}
                >
                  Remove All
                </button>
                <CartListView />
                <div className="checkout-container">
                  <h1 className="total-text">
                    Order Total:{' '}
                    <span className="total-amount-text">
                      Rs{computeTotalprice()}/-
                    </span>
                  </h1>
                  <p className="length-text">{cartList.length} items in cart</p>
                </div>
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)
export default Cart

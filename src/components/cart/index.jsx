import CartButton from "../cart-button"
import CartItems from "../cart-items"
import CartTotal from "../cart-total"
import iconCarbon from "/assets/images/icon-carbon-neutral.svg"
import { useCartStore } from "../../store/cart.store"

const Cart = () => {

  const { toggleClose, cart } = useCartStore();
  return (
    <div className="bg-Rose-50 p-6 rounded-xl">
      <h2 className="font-bold text-2xl text-Red mb-6 ">Your Cart ({cart.length})</h2>
      {

        cart.map((item, index) =>
          <CartItems key={index} {...item} />

        )

      }

      <CartTotal />
      <div className="flex bg-Rose-100 p-4 gap-3 justify-center rounded-xl items-center mb-5">
        <img src={iconCarbon} alt="icon-carbon-neutral" />
        <p className="text-sm">This is a <span className="font-bold text-Rose-900">carbon-neutral</span> delivery</p>
      </div>
      <CartButton onClick={toggleClose} text="Confirm order" />
    </div>
  )
}

export default Cart
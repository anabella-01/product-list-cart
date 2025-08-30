import CartButton from "../cart-button"
import CartConfirmItem from "../cart-confirm-item"
import CartTotal from "../cart-total"
import checkIcon from "/assets/images/icon-order-confirmed.svg"
import { useCartStore } from "../../store/cart.store"

const CartConfirmation = () => {

  const { isClose, toggleClose, cart, resetCart } = useCartStore();

  const handleNewOrder = () => {
    toggleClose();
    resetCart();
  }

  return (
    <dialog hidden={isClose} className="bg-black/50 w-full fixed h-screen grid place-content-center">
      <div className="w-[375px] md:w-[600px] py-10 px-6 bg-white rounded-xl">
        <img src={checkIcon} alt="icon-order-confirmed" />
        <h2 className="text-3xl font-bold">Order Confirmed</h2>
        <p className="text-Rose-400 mb-6">We hope you enjoy your food!</p>
        <div className="bg-Rose-50">
          {
            cart.map((item, index) => <CartConfirmItem key={index} {...item} />)
          }
          <CartTotal />
        </div>
        <CartButton onClick={handleNewOrder} text="Start New Order" />
      </div>
    </dialog>



  )
}

export default CartConfirmation
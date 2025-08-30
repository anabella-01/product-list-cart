import { useCartStore } from "../../store/cart.store"

const CartTotal = () => {
  const {totalCart} = useCartStore()
  return (
     <div className="flex justify-between p-4 my-6">
            <p>Order Total</p>
            <p className="font-bold text-Rose-900 text-2xl">${totalCart().toFixed(2)}</p>
          </div>
  )
}

export default CartTotal
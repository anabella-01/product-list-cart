import remove from "/assets/images/icon-remove-item.svg"
import { useCartStore } from "../../store/cart.store"

const CartItems = ({name, price, quantity}) => {

    const {deleteItemFromCart} = useCartStore()

    return (
        <div className="border-2 border-transparent border-b-Rose-100 text-sm py-4">
            <div className="flex justify-between items-center">
                <div>
                    <h3>{name}</h3>
                    <div className="flex gap-2">
                        <p className="text-Red font-bold">{quantity}x</p>
                        <p className="text-Rose-400 ">@${price.toFixed(2)}</p>
                        <p className="text-Rose-400 font-bold">${(quantity * price).toFixed(2)}</p>
                    </div>
                </div>
                <img onClick={()=>deleteItemFromCart(name)} className="size-[18px] border border-Rose-300 rounded-full p-0.5 cursor-pointer hover:border-Rose-900"
                src={remove} 
                alt="icon-remove-item" />
            </div>
        </div>
    )
}

export default CartItems
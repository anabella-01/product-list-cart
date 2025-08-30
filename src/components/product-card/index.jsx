import { useState } from "react"
import cartIcon from "/assets/images/icon-add-to-cart.svg"
import decrement from "/assets/images/icon-decrement-quantity.svg"
import increment from "/assets/images/icon-increment-quantity.svg"
import { useCartStore } from "../../store/cart.store"


const ProductCard = ({ image, name, category, price }) => {

    const { addItemToCart, updateItemToCart, deleteItemFromCart, cart } = useCartStore();

    //const [quantity, setQuantity] = useState(0);

    let quantity = 0;
    const itemsInCart = cart.filter(item => item.name === name)

    if(itemsInCart.length > 0){
        quantity = itemsInCart[0].quantity
        console.log(quantity)
    }



    const increaseQuantity = () => {

        const newQuantity = quantity + 1
      //  setQuantity(newQuantity);

        if (newQuantity > 1) {
            updateItemToCart({
                image,
                name,
                price,
                quantity: newQuantity
            })
        } else {
            addItemToCart({
                image,
                name,
                price,
                quantity: newQuantity
            })
        }
    }

    const decreaseQuantity = () => {
        const newQuantity = quantity - 1
       // setQuantity(newQuantity);

        if (newQuantity === 0) {
            deleteItemFromCart(name)
        } else {
            updateItemToCart({
                image,
                name,
                price,
                quantity: newQuantity
            })
        }

    }

    return (
        <div className="relative">

            <picture>
                <source media="(min-width: 768px)" srcSet={image.tablet} />
                <source media="(min-width: 1440px)" srcSet={image.desktop} />
                <img className="rounded-xl"
                    src={image.mobile}
                    alt={name}
                />
            </picture>

            {quantity === 0 ? (<button onClick={increaseQuantity} className="flex justify-center gap-4 bg-Rose-50 w-40 rounded-full border-2 border-Rose-300 p-3 absolute inset-x-0 mx-auto top-[190px] cursor-pointer hover:border-Red transition-colors">
                <img className="rounded-lg" src={cartIcon} alt="icon-add-to-cart" />
                <span className="hover:text-Red">Add to cart</span>
            </button>) : (<div className="flex justify-between items-center bg-Red w-40 rounded-full p-3 absolute inset-x-0 mx-auto top-[190px] cursor-pointer transition-colors">
                <img className="border border-Rose-50 size-[18px] rounded-full p-1"
                    onClick={decreaseQuantity}
                    src={decrement}
                    alt="icon-decrement-quantity" />
                <span className="text-Rose-50">{quantity}</span>
                <img className="border border-Rose-50 size-[18px] rounded-full p-1"
                    onClick={increaseQuantity}
                    src={increment}
                    alt="icon-increment-quantity" />
            </div>)}

            <div className="my-8">
                <p className="text-Rose-500 text-sm">{category}</p>
                <h2 className="font-bold">{name}</h2>
                <p className="text-Red font-semibold">${price.toFixed(2)}</p>
            </div>

        </div>
    )
}

export default ProductCard
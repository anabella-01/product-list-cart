
const CartConfirmItem = ({name,price, quantity, image}) => {

    return (
        <div className="border-1 border-transparent border-b-Rose-100 text-sm py-4">
            <div className="flex justify-between items-center px-4">
                <img className="rounded-lg size-12" src={image.thumbnail} alt={name} />
                <div>
                    <h3 className="text-Rose-900 font-bold">{name}</h3>
                    <div className="flex gap-2">
                        <p className="text-Red font-semibold">{quantity}x</p>
                        <p className="text-Rose-500 ">@${price.toFixed(2)}</p>
                    </div>
                </div>
                 <p className="text-Rose-900 font-bold">${quantity * price.toFixed(2)}</p>
            </div>
        </div>
    )
}

export default CartConfirmItem
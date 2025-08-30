
const CartButton = ({text, onClick}) => {
  return (
     <button onClick={onClick} className="w-full p-4 bg-Red rounded-full text-Rose-50 font-semibold cursor-pointer">{text}</button>
  )
}

export default CartButton
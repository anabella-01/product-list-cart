import ProductCard from "../product-card"
import { useCartStore } from "../../store/cart.store"


const CardsContainer = () => {

    const {products} = useCartStore()

    return (
        <div className="grid grid-cols-1 gap-6 w-[327px] md:w-[688px] md:grid-cols-3">
            {

                products.map((item, index) => <ProductCard key={index} {...item} />)

            }

        </div>
    )
}

export default CardsContainer
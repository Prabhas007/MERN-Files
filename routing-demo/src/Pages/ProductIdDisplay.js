import { useParams } from "react-router-dom";
import { products } from "./data";

export default function ProductDisplayId(){

    const {id} = useParams()

    const Product = products.find((item)=> item.id===parseInt(id))

    return (
        <div>
            {Product?(
                <>
                    <h1>Id:{id}</h1>
                    <h1>Product Name: {Product.name}</h1>
                </>
                ):(<h1>This is not there</h1>)
            }
        </div>
        
    )
}
import { Input,Button } from "antd"
import axios from "axios"
import { useEffect, useState } from "react"
import ProductItem from "../modules/ProductItem"



 export interface ProductType {
    id: number,
    title: string,
    price: number,
    description: string
    image:string
    rating: {
      rate:number 
      count: number
}
 }

 
 const Products = () => {
     const [product,setProduct] = useState <ProductType[]>([])
     const [reflesh,setReflesh] = useState(false)
     useEffect(() =>{
         axios.get("https://fakestoreapi.com/products").then(res =>{
             setProduct(res.data); 
            })
        },[reflesh])
       
        function handleSearchInput(e:React.ChangeEvent<HTMLInputElement>){
            if(!e.target.value)setReflesh(!reflesh)
                let seachFilter = product.filter(item => item.title.toLowerCase().includes(e.target.value))
                setProduct(seachFilter) 
        }
    
  return (
    <div className="p-5">
      <div className="flex justify-between">
        <Input onChange={ handleSearchInput} size="large" className="!w-[300px]" placeholder="Saarch" />
        <Button size="large" className="!bg-blue-600 !text-white">Create</Button>
      </div>
      <div className="flex flex-wrap justify-between pt-[20px] gap-5">
      {product.map(item => <ProductItem key={item.id} item ={item}/>)}

      </div>
    </div>
  )
}

export default Products

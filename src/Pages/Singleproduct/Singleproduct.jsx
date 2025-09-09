import { useEffect, useState } from "react"
import { Card } from "react-bootstrap"
import { useParams } from "react-router"


export default function Singleproduct() {
const {id} = useParams()

const [product , setprouduct] = useState(null)
useEffect(() => {
  fetch(`https://fakestoreapi.com/products/${id}`)
    .then(response => response.json())
    .then(data => setprouduct(data));
}, [id])


  return (
   <div className="d-flex justify-content-center align-items-center">
      <Card className="p-4 w-50 shadow  bg-secondary">
          <div className="pruduct-image">
            <img src={product?.image} alt="" />
          </div>
        <div >
            <h3 >{product?.title}</h3>
            <p >{product?.description}</p>
            <p>{product?.price}</p>
            
        </div>



        </Card>
   </div>
  )
}
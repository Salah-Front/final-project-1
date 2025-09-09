import { useEffect, useState } from "react"
import {  Col, Container, Row } from "react-bootstrap";
import Productscard from "../../Components/Products/Productscard";



export default function Shop() {

const [products , setprouducts] = useState([])



  useEffect(()=>{

    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then((data)=>setprouducts(data));
  },[])
  return (
   <Container >
     <Row className="g-3">
        

         {
        products.map((product) =>(

       <Col lg={3} md={6 } sm={12} key={product.id}>
        <Productscard  product={product}/>
        </Col>


        ))



      }
     </Row>
   </Container>
  )
}
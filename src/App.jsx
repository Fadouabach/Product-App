import { Card } from "react-bootstrap"
import Name from "./components/Name"
import Price from "./components/Price"
import ProductDescription from "./components/ProductDescription"
import Image from "./components/Image"

const firstName = "Fadoua"

function App() {
  return (
    <div style={{ padding: "40px" }}>
     <Card className="product-card">
  <Card.Body className="text-center">
    <Image />
    <Name />
    <Price />
    <ProductDescription />
  </Card.Body>
</Card>


  <div className="hello-section">
  <h2>
    Hello, {firstName ? firstName : "there!"}
  </h2>

  {firstName && (
    <img
      src="/image.webp"
      alt="hello"
      className="hello-image"
    />
  )}
</div>

    </div>
  )
}

export default App


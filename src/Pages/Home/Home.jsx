
import { Card, Col, Container, Row } from 'react-bootstrap'
import Herosection from '../../Components/Herosection/Herosection'

export default function Home() {
return (
    <div>
    <Herosection/>

    <section className='py-5' style={{ backgroundColor: '#f8f9fa' }}>
      <Container>
        <Row>
          <Col lg={3} md={6} sm={12} className="mb-4">
            <Card className='shadow text-center h-100 border-0'>
              <Card.Body className="p-4">
                <div className="mb-3" style={{ fontSize: '2.5rem', color: '#3a86ff' }}><i className="fa-solid fa-van-shuttle"></i></div>
                <Card.Title className="mb-2">Fast Delivery</Card.Title>
                <Card.Text className="text-muted">
                  Start from $10
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-4">
            <Card className='shadow text-center h-100 border-0'>
              <Card.Body className="p-4">
                <div className="mb-3" style={{ fontSize: '2.5rem', color: '#3a86ff' }}><i className="fa-solid fa-star"></i></div>
                <Card.Title className="mb-2">Money Guarantee</Card.Title>
                <Card.Text className="text-muted">
                  7 Days Back
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-4">
            <Card className='shadow text-center h-100 border-0'>
              <Card.Body className="p-4">
                <div className="mb-3" style={{ fontSize: '2.5rem', color: '#3a86ff' }}><i className="fa-solid fa-clock"></i></div>
                <Card.Title className="mb-2">365 Days</Card.Title>
                <Card.Text className="text-muted">
                  For free return
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={3} md={6} sm={12} className="mb-4">
            <Card className='shadow text-center h-100 border-0'>
              <Card.Body className="p-4">
                <div className="mb-3" style={{ fontSize: '2.5rem', color: '#3a86ff' }}><i className="fa-solid fa-credit-card"></i></div>
                <Card.Title className="mb-2">Payment</Card.Title>
                <Card.Text className="text-muted">
                  Secure system
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
    </div>
    )
}

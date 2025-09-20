import Container from '../../components/Container'

const ContactPage = () => {
  return (
    <Container>
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="text-lg text-gray-700">
          Have questions? We’d love to hear from you. Email us at:
        </p>
        <p className="text-blue-600 font-medium">contact@simplesite.com</p>
      </div>
    </Container>
  )
}

export default ContactPage

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import ContactPage from './pages/ContactPage'
import ServicesParticuliers from './pages/ServicesParticuliers'
import ServicesEntreprises from './pages/ServicesEntreprises'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/services-particuliers' element={<ServicesParticuliers />} />
          <Route path='/services-entreprises' element={<ServicesEntreprises />} />
          <Route path='/contact' element={<ContactPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

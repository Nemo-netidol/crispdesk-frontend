import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Member from './Member'
import OrderEntry from './OrderEntry'
import OrderTracking from './OrderTracking'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OrderEntry />} />
        <Route path="/order-entry" element={<OrderEntry />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/member" element={<Member />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

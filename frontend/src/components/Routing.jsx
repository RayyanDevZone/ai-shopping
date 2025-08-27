
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ResultCard from '../components/ResultCard'
import Account from '../pages/Account'
import Watchlist from '../pages/Watchlist'
import ShoppingCart from '../pages/ShoppingCart'
const Routing = () => {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/account' element={<Account />} />
        <Route path='/watchlist' element={<Watchlist />} />
        <Route path='/cart' element ={<ShoppingCart />} />

        {/* <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/verify-email' element={<VerifyEmail />} />
        <Route path='/verify-email-success' element={<VerifyEmailSuccess />} />
        <Route path='/verify-email-failed' element={<VerifyEmailFailed />} /> */}
        <Route path='/navbar' element={<Navbar />} />
        <Route path='/footer' element={<Footer />} />
        <Route path='/result-card' element={<ResultCard />} />
    </Routes>
  )
}

export default Routing
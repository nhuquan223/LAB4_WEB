import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import HelloWorld from './components/HelloWorld';
import Counter from './components/Counter';
import ToggleVisibility from './components/ToggleVisibility';
import TodoList from './components/TodoList';
import FilterableTodoList from './components/FilterableTodoList';
import GreetingCard from './components/GreetingCard';
import Timer from './components/Timer';
import UserProfile from './components/UserProfile';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import LoginForm from './components/LoginForm';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import ThemeSwitcher from './components/ThemeSwitcher';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { CartProvider, useCart } from './components/CartContext';
import './App.css';

function AppContent() {
  const { theme } = useTheme();
  const bg = theme === 'light' ? '#f5f5f5' : '#222';
  const color = theme === 'light' ? '#222' : '#f5f5f5';
  return (
    <div style={{ minHeight: '100vh', background: bg, color }}>
      <ThemeSwitcher />
      <Router>
        <nav style={{textAlign:'center',margin:'20px'}}>
          <NavLink to="/" end style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Home</NavLink>
          <NavLink to="/about" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>About</NavLink>
          <NavLink to="/contact" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Contact</NavLink>
          <NavLink to="/login" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Login</NavLink>
          <NavLink to="/shop" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Shop</NavLink>
          <NavLink to="/cart" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Cart</NavLink>
          <NavLink to="/checkout" style={({isActive})=>({margin:'0 10px',fontWeight:isActive?'bold':'normal',color:isActive?'#1976d2':color})}>Checkout</NavLink>
        </nav>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/shop" element={<ProductListWithCart />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/" element={
            <div>
              <Home />
              <HelloWorld />
              <Counter />
              <ToggleVisibility />
              <TodoList />
              <FilterableTodoList />
              <Timer />
              <UserProfile />
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                <GreetingCard name="Alice" />
                <GreetingCard name="Bob" />
                <GreetingCard name="Charlie" />
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </div>
  );
}

function ProductListWithCart() {
  const { addToCart } = useCart();
  return <ProductList onAddToCart={addToCart} />;
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;

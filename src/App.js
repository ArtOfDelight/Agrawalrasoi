import React, { useState, useEffect } from 'react';

const menuData = {
  morning: [
    { name: 'Poha', price: 50 },
    { name: 'Upma (Dry)', price: 50 },
    { name: 'Upma (Wet)', price: 50 },
    { name: 'Poori Aloo Sabji (Gravy)', price: 65 },
    { name: 'Poori Aloo Sabji (Dry)', price: 65 },
    { name: 'Masala Aloo Poori Sabji (Dry)', price: 70 },
    { name: 'Masala Aloo Poori Sabji (Gravy)', price: 70 },
    { name: 'Suji Cheela', price: 70 },
    { name: 'Bread Poha', price: 60 },
  ],
  paratha: [
    { name: 'Aloo Paratha', price: 30 },
    { name: 'Onion Paratha', price: 35 },
    { name: 'Sattu Paratha', price: 35 },
    { name: 'Paneer Paratha', price: 60 },
    { name: 'Garlic Paratha', price: 40 },
    { name: 'Plain Paratha', price: 15 },
    { name: 'Roti', price: 10 },
  ],
  main: [
    { name: 'Aloo Jeera (Half)', price: 50 },
    { name: 'Aloo Jeera (Full)', price: 100 },
    { name: 'Aloo Pyaz (Half)', price: 70 },
    { name: 'Aloo Pyaz (Full)', price: 130 },
    { name: 'Aloo Gravy (Half)', price: 50 },
    { name: 'Aloo Gravy (Full)', price: 100 },
    { name: 'Bhindi (Half)', price: 60 },
    { name: 'Bhindi (Full)', price: 120 },
    { name: 'Pata Gobi (Half)', price: 50 },
    { name: 'Pata Gobi (Full)', price: 100 },
    { name: 'Paneer Butter Masala (Small)', price: 180 },
    { name: 'Paneer Butter Masala (Large)', price: 300 },
    { name: 'Kadhi (Half)', price: 50 },
    { name: 'Kadhi (Full)', price: 100 },
    { name: 'Jeera Dal Fry (Half)', price: 70 },
    { name: 'Jeera Dal Fry (Full)', price: 140 },
  ],
  rice: [
    { name: 'Plain Rice', price: 110 },
    { name: 'Jeera Rice', price: 129 },
    { name: 'Fried Rice', price: 169 },
    { name: 'Paneer Fried Rice', price: 189 },
    { name: 'Schezwan Fried Rice', price: 179 },
  ],
  beverage: [
    { name: 'Lassi', price: 50 },
    { name: 'Masala Lassi', price: 60 },
    { name: 'Chaas', price: 40 },
    { name: 'Cold Coffee', price: 99 },
    { name: 'KitKat Shake', price: 149 },
    { name: 'Oreo Shake', price: 149 },
  ],
  thali: [
    { name: 'Delux Thali', price: 160 },
    { name: 'Indian Thali', price: 120 },
    { name: 'Fried Rice Thali', price: 150 },
    { name: 'Paratha Box', price: 110 },
  ],
  chinese: [
    { name: 'Simple Maggi', price: 60 },
    { name: 'Vegetable Maggi', price: 70 },
    { name: 'Aloo Sandwich', price: 80 },
    { name: 'Cheese Sandwich', price: 110 },
    { name: 'Paneer Sandwich', price: 140 },
    { name: 'Bombay Sandwich', price: 100 },
  ],
  health: [
    { name: 'Dalia (Plain)', price: 129 },
    { name: 'Dalia (Sweet)', price: 129 },
    { name: 'Khichdi Spicy (Plain)', price: 149 },
    { name: 'Khichdi Spicy (Vegetable)', price: 149 },
    { name: 'Masala Oats', price: 120 },
  ],
  fasting: [
    { name: 'Sabudana Khichdi', price: 60 },
    { name: 'Sabudana Khichdi (Ghee)', price: 70 },
    { name: 'Sabudana Vada', price: 70 },
  ],
};

const MenuItem = ({ item, updateQuantity }) => {
  const [quantity, setQuantity] = useState(0);

  const handleQuantityChange = (change) => {
    const newQty = Math.max(0, quantity + change);
    setQuantity(newQty);
    updateQuantity(item.name, newQty);
  };

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '15px',
        padding: '20px',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s',
        border: '2px solid transparent',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.borderColor = '#FFD700';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,215,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'transparent';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div
        style={{
          fontSize: '1.2em',
          fontWeight: 'bold',
          marginBottom: '8px',
          color: '#FFD700',
        }}
      >
        {item.name}
      </div>
      <div
        style={{
          fontSize: '1.1em',
          color: '#90EE90',
          marginBottom: '10px',
        }}
      >
        ₹{item.price}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px' }}>
        <button
          style={{
            background: '#FFD700',
            color: '#8B0000',
            border: 'none',
            width: '35px',
            height: '35px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.2em',
            transition: 'all 0.3s',
          }}
          onClick={() => handleQuantityChange(-1)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 3px 10px rgba(255,215,0,0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          -
        </button>
        <div
          style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '8px 15px',
            borderRadius: '20px',
            fontWeight: 'bold',
            minWidth: '50px',
            textAlign: 'center',
          }}
        >
          {quantity}
        </div>
        <button
          style={{
            background: '#FFD700',
            color: '#8B0000',
            border: 'none',
            width: '35px',
            height: '35px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.2em',
            transition: 'all 0.3s',
          }}
          onClick={() => handleQuantityChange(1)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 3px 10px rgba(255,215,0,0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

const MenuSection = ({ section, items, updateQuantity, isActive }) => (
  <div
    id={section}
    style={{
      display: isActive ? 'grid' : 'none',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
      animation: isActive ? 'fadeIn 0.5s' : 'none',
    }}
  >
    {items.map((item, index) => (
      <MenuItem key={index} item={item} updateQuantity={updateQuantity} />
    ))}
  </div>
);

const CartSidebar = ({ cart, updateCart, toggleCart, placeOrder, viewOrderHistory, isOpen }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const total = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      id="cart-sidebar"
      style={{
        position: 'fixed',
        top: '0',
        right: isOpen ? '0' : '-400px',
        width: '400px',
        height: '100vh',
        background: 'linear-gradient(135deg, #2C1810, #8B0000)',
        transition: 'right 0.3s',
        padding: '20px',
        boxShadow: '-5px 0 20px rgba(0,0,0,0.5)',
        overflowY: 'auto',
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: '#FFD700', marginBottom: '20px', textAlign: 'center', fontSize: '1.5em', fontWeight: 'bold' }}>
        Your Order
      </h2>
      <div
        style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '20px',
          borderRadius: '15px',
          marginBottom: '20px',
        }}
      >
        <div style={{ marginBottom: '15px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '5px',
              color: '#FFD700',
              fontWeight: 'bold',
            }}
          >
            Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              updateCart();
            }}
            placeholder="Enter your name"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid rgba(255,215,0,0.3)',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: '1em',
            }}
            required
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '5px',
              color: '#FFD700',
              fontWeight: 'bold',
            }}
          >
            Phone Number *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              updateCart();
            }}
            placeholder="Enter your phone number"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid rgba(255,215,0,0.3)',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: '1em',
            }}
            required
          />
        </div>
        <div>
          <label
            style={{
              display: 'block',
              marginBottom: '5px',
              color: '#FFD700',
              fontWeight: 'bold',
            }}
          >
            Delivery Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter delivery address (optional)"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid rgba(255,215,0,0.3)',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: '1em',
            }}
          />
        </div>
      </div>
      <div>
        {Object.values(cart).length === 0 ? (
          <div style={{ textAlign: 'center', color: '#ccc', padding: '20px' }}>
            Your cart is empty
          </div>
        ) : (
          Object.values(cart).map((item, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.1)',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontWeight: 'bold' }}>{item.name}</div>
                <div style={{ color: '#90EE90' }}>₹{item.price} x {item.quantity}</div>
              </div>
              <div style={{ color: '#FFD700', fontWeight: 'bold' }}>
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))
        )}
      </div>
      <div
        style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '15px',
          borderRadius: '10px',
          margin: '20px 0',
          fontWeight: 'bold',
          fontSize: '1.2em',
        }}
      >
        Total: ₹{total}
      </div>
      <button
        style={{
          width: '100%',
          background: itemCount > 0 && name && phone ? 'linear-gradient(45deg, #FFD700, #FFA500)' : '#666',
          color: itemCount > 0 && name && phone ? '#8B0000' : 'white',
          border: 'none',
          padding: '15px',
          borderRadius: '10px',
          fontWeight: 'bold',
          fontSize: '1.2em',
          cursor: itemCount > 0 && name && phone ? 'pointer' : 'not-allowed',
          marginBottom: '10px',
        }}
        onClick={() => placeOrder({ name, phone, address })}
        disabled={!(itemCount > 0 && name && phone)}
        onMouseEnter={(e) => {
          if (itemCount > 0 && name && phone) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(255,215,0,0.4)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        Place Order
      </button>
      <button
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.2)',
          border: 'none',
          padding: '15px',
          borderRadius: '10px',
          fontWeight: 'bold',
          fontSize: '1.2em',
          cursor: 'pointer',
          color: 'white',
        }}
        onClick={viewOrderHistory}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(255,215,0,0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        View Order History
      </button>
    </div>
  );
};

const BillModal = ({ order, closeBill }) => {
  if (!order) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
      }}
    >
      <div
        style={{
          background: 'white',
          color: '#333',
          padding: '30px',
          borderRadius: '15px',
          maxWidth: '400px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: '20px',
            borderBottom: '2px solid #8B0000',
            paddingBottom: '15px',
          }}
        >
          <h2 style={{ color: '#8B0000', marginBottom: '5px', fontSize: '1.5em', fontWeight: 'bold' }}>
            AGARWAL RASOI
          </h2>
          <p>📞 9893325640 | 7898019081</p>
          <p>Order #{order.orderNumber}</p>
          <p>{order.date}</p>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <strong>Customer:</strong> {order.customerName}<br />
          <strong>Phone:</strong> {order.customerPhone}<br />
          {order.customerAddress && (
            <>
              <strong>Address:</strong> {order.customerAddress}
              <br />
            </>
          )}
        </div>
        {order.items.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <div>
              {item.name} (₹{item.price} x {item.quantity})
            </div>
            <div>₹{item.total}</div>
          </div>
        ))}
        <div
          style={{
            fontWeight: 'bold',
            fontSize: '1.2em',
            color: '#8B0000',
            marginTop: '15px',
            paddingTop: '15px',
            borderTop: '2px solid #8B0000',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>Total Amount:</span>
          <span>₹{order.total}</span>
        </div>
        <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9em' }}>
          <p>Thank you for ordering with us!</p>
          <p>🚚 Free delivery on orders over Rs-350 upto 3 km</p>
        </div>
        <button
          style={{
            background: '#8B0000',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '15px',
            width: '100%',
          }}
          onClick={closeBill}
        >
          Close & Print
        </button>
      </div>
    </div>
  );
};

const OrderHistory = ({ orders, isVisible }) => (
  <div
    style={{
      marginTop: '30px',
      background: 'rgba(255,255,255,0.1)',
      padding: '20px',
      borderRadius: '15px',
      display: isVisible ? 'block' : 'none',
    }}
  >
    <h2
      style={{
        color: '#FFD700',
        textAlign: 'center',
        marginBottom: '20px',
        fontSize: '1.5em',
        fontWeight: 'bold',
      }}
    >
      Order History
    </h2>
    {orders.length === 0 ? (
      <div style={{ textAlign: 'center', color: '#ccc', padding: '20px' }}>
        No previous orders found
      </div>
    ) : (
      orders.map((order, index) => (
        <div
          key={index}
          style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '15px',
            borderRadius: '10px',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <strong style={{ color: '#FFD700' }}>Order #{order.orderNumber}</strong>
            <span style={{ color: '#90EE90' }}>₹{order.total}</span>
          </div>
          <div style={{ marginBottom: '5px', fontSize: '0.9em' }}>{order.date}</div>
          <div style={{ marginBottom: '5px' }}>
            <strong>Customer:</strong> {order.customerName} - {order.customerPhone}
          </div>
          <div style={{ fontSize: '0.9em', color: '#ccc' }}>
            {order.items.map((item) => `${item.name} x${item.quantity}`).join(', ')}
          </div>
        </div>
      ))
    )}
  </div>
);

const App = () => {
  const [activeSection, setActiveSection] = useState('morning');
  const [cart, setCart] = useState({});
  const [orderHistory, setOrderHistory] = useState([]);
  const [orderCounter, setOrderCounter] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

  const updateQuantity = (itemName, newQty) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newQty === 0) {
        delete newCart[itemName];
      } else {
        const menuItem = Object.values(menuData).flat().find((item) => item.name === itemName);
        newCart[itemName] = {
          name: itemName,
          price: menuItem.price,
          quantity: newQty,
        };
      }
      return newCart;
    });
  };

  const updateCart = () => {
    setCart({ ...cart });
  };

  const toggleCart = () => setCartOpen(!cartOpen);

  const placeOrder = async ({ name, phone, address }) => {
    if (!name || !phone) {
      alert('Please enter your name and phone number');
      return;
    }
    if (Object.keys(cart).length === 0) {
      alert('Your cart is empty');
      return;
    }

    const orderNumber = `AG${String(orderCounter).padStart(4, '0')}`;
    const orderDate = new Date().toLocaleString();
    const total = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderItems = Object.values(cart).map((item) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      total: item.price * item.quantity,
    }));

    const order = {
      orderNumber,
      date: orderDate,
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      items: orderItems,
      total,
    };

    setOrderHistory((prev) => [order, ...prev]);
    setOrderCounter((prev) => prev + 1);

    try {
      const sheetData = {
        orderNumber,
        date: orderDate,
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        items: orderItems.map((item) => `${item.name} (₹${item.price} x ${item.quantity})`).join(', '),
        total,
      };
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sheetData),
      });
      if (!response.ok) throw new Error('Failed to save to Google Sheets');
      console.log('Order saved to Google Sheets successfully');
    } catch (error) {
      console.error('Failed to save to Google Sheets:', error);
    }

    setCurrentOrder(order);
    setCart({});
    setCartOpen(false);
  };

  const closeBill = () => {
    setCurrentOrder(null);
    window.print();
  };

  const viewOrderHistory = () => setShowHistory(!showHistory);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const cartSidebar = document.getElementById('cart-sidebar');
      const cartToggle = document.getElementById('cart-toggle');
      if (cartSidebar && cartToggle && !cartSidebar.contains(event.target) && !cartToggle.contains(event.target)) {
        setCartOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #8B0000, #2C1810)',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '20px',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: '30px',
            background: 'rgba(0,0,0,0.3)',
            padding: '20px',
            borderRadius: '15px',
          }}
        >
          <div
            style={{
              background: '#FF4444',
              padding: '10px',
              borderRadius: '20px',
              marginBottom: '10px',
              fontWeight: 'bold',
            }}
          >
            🚚 Free delivery on orders over Rs-350 upto 3 km.
          </div>
          <h1
            style={{
              fontSize: '2.5em',
              color: '#FFD700',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              marginBottom: '10px',
            }}
          >
            AGARWAL RASOI
          </h1>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              marginTop: '10px',
              flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
            }}
          >
            <div
              style={{
                background: '#FFD700',
                color: '#8B0000',
                padding: '8px 15px',
                borderRadius: '20px',
                fontWeight: 'bold',
              }}
            >
              📞 9893325640
            </div>
            <div
              style={{
                background: '#FFD700',
                color: '#8B0000',
                padding: '8px 15px',
                borderRadius: '20px',
                fontWeight: 'bold',
              }}
            >
              📞 7898019081
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '20px',
            flexWrap: 'wrap',
          }}
        >
          {Object.keys(menuData).map((section) => (
            <button
              key={section}
              style={{
                background: activeSection === section ? '#FFD700' : 'rgba(255,255,255,0.2)',
                border: 'none',
                padding: '12px 20px',
                borderRadius: '25px',
                color: activeSection === section ? '#8B0000' : 'white',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s',
              }}
              onClick={() => setActiveSection(section)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {section.charAt(0).toUpperCase() + section.slice(1).replace(/([A-Z])/g, ' $1')}
            </button>
          ))}
        </div>
        {Object.entries(menuData).map(([section, items]) => (
          <MenuSection
            key={section}
            section={section}
            items={items}
            updateQuantity={updateQuantity}
            isActive={activeSection === section}
          />
        ))}
        <button
          id="cart-toggle"
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#FFD700',
            color: '#8B0000',
            border: 'none',
            padding: '15px',
            borderRadius: '50%',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1.2em',
            zIndex: 1001,
            boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
            transition: 'all 0.3s',
          }}
          onClick={toggleCart}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          🛒 <span>{Object.values(cart).reduce((sum, item) => sum + item.quantity, 0)}</span>
        </button>
        <CartSidebar
          cart={cart}
          updateCart={updateCart}
          toggleCart={toggleCart}
          placeOrder={placeOrder}
          viewOrderHistory={viewOrderHistory}
          isOpen={cartOpen}
        />
        <BillModal order={currentOrder} closeBill={closeBill} />
        <OrderHistory orders={orderHistory} isVisible={showHistory} />
      </div>
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, Heart, User, MapPin, Key, 
  Trash2, Plus, LogOut, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { 
    user, orders, wishlist, products, 
    toggleWishlist, addToCart, updateUser, 
    addAddress, removeAddress 
  } = useApp();

  const [activeTab, setActiveTab] = useState('orders');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });
  const [pwForm, setPwForm] = useState({ oldPw: '', newPw: '' });
  const [pwSuccess, setPwSuccess] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ type: 'Home', street: '', city: '', state: '', zip: '' });

  // Get wishlisted products
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Tracking steps labels
  const trackingSteps = ['Placed', 'Roasted', 'Shipped', 'Out for Delivery', 'Delivered'];

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateUser(profileForm);
    setProfileSuccess('Profile details updated successfully');
    setTimeout(() => setProfileSuccess(''), 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (pwForm.oldPw && pwForm.newPw) {
      setPwSuccess('Password changed successfully');
      setPwForm({ oldPw: '', newPw: '' });
      setTimeout(() => setPwSuccess(''), 3000);
    }
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (addressForm.street && addressForm.city && addressForm.state && addressForm.zip) {
      addAddress(addressForm);
      setAddressForm({ type: 'Home', street: '', city: '', state: '', zip: '' });
      setShowAddressForm(false);
    }
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-coffee/10 pb-8 mb-10 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Welcome Back</span>
          <h1 className="font-playfair text-3xl md:text-5xl font-black text-coffee mt-1 tracking-wide">
            {user?.name || 'Aiden Vance'}
          </h1>
          <p className="text-xs text-coffee/40 mt-1">Member since 2026</p>
        </div>
        <Link to="/" className="w-fit border border-red-500/20 hover:border-red-500 text-red-500/80 hover:text-red-500 px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center transition-all">
          <LogOut className="w-4 h-4 mr-2" />
          <span>Logout Session</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Navigation Sidebar (3 Columns) */}
        <aside className="lg:col-span-3 flex flex-col space-y-2 bg-[#FFF9F5] border border-coffee/5 p-5 rounded-2xl h-fit shadow-sm">
          {[
            { id: 'orders', label: 'Order History', icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'wishlist', label: `My Wishlist (${wishlist.length})`, icon: <Heart className="w-4 h-4" /> },
            { id: 'profile', label: 'Profile Settings', icon: <User className="w-4 h-4" /> },
            { id: 'addresses', label: 'Manage Addresses', icon: <MapPin className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setPwSuccess(''); setProfileSuccess(''); }}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-[#D91F1F] text-white shadow-sm'
                  : 'text-coffee/70 hover:bg-white hover:text-coffee border border-transparent hover:border-coffee/5'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Content Body (9 Columns) */}
        <div className="lg:col-span-9 bg-cream border border-coffee/5 p-6 md:p-8 rounded-2xl min-h-[400px] shadow-sm">
          
          {/* TAB 1: ORDERS & TRACKING */}
          {activeTab === 'orders' && (
            <div className="space-y-8">
              <h2 className="font-playfair text-2xl font-bold text-coffee mb-6">Orders & Delivery Tracking</h2>
              
              {orders.length === 0 ? (
                <div className="text-center py-10 text-coffee/50">
                  <p>You haven't placed any orders yet.</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="border border-coffee/10 rounded-2xl p-6 bg-white space-y-6 shadow-sm">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-coffee/10 pb-4 gap-2 text-xs">
                      <div>
                        <span className="text-coffee/40 uppercase tracking-widest block mb-0.5">Order Placed</span>
                        <strong className="text-coffee">{order.date}</strong>
                      </div>
                      <div>
                        <span className="text-coffee/40 uppercase tracking-widest block mb-0.5">Order ID</span>
                        <strong className="text-[#D91F1F]">{order.id}</strong>
                      </div>
                      <div>
                        <span className="text-coffee/40 uppercase tracking-widest block mb-0.5">Total Paid</span>
                        <strong className="text-coffee">${order.total.toFixed(2)}</strong>
                      </div>
                      <div>
                        <span className="text-coffee/40 uppercase tracking-widest block mb-0.5">Status</span>
                        <span className="bg-[#D91F1F]/10 text-[#D91F1F] px-2.5 py-0.5 rounded-full font-bold">{order.status}</span>
                      </div>
                    </div>

                    {/* Tracking Timeline */}
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#C9A227] font-bold block mb-4">Delivery Progress</span>
                      <div className="grid grid-cols-5 text-center relative">
                        {/* Timeline Bar */}
                        <div className="absolute top-2 left-[10%] right-[10%] h-0.5 bg-coffee/10 z-0" />
                        <div 
                          className="absolute top-2 left-[10%] h-0.5 bg-[#D91F1F] z-0 transition-all duration-1000" 
                          style={{ width: `${order.trackingStep * 20}%` }}
                        />

                        {/* Steps */}
                        {trackingSteps.map((step, idx) => {
                          const isDone = idx <= order.trackingStep;
                          return (
                            <div key={step} className="flex flex-col items-center z-10 relative">
                              <div
                                className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[8px] font-bold ${
                                  isDone 
                                    ? 'bg-[#D91F1F] border-[#D91F1F] text-white' 
                                    : 'bg-white border-coffee/20 text-coffee/30'
                                }`}
                              >
                                {isDone ? '✓' : idx + 1}
                              </div>
                              <span className={`text-[9px] uppercase tracking-wider mt-2 block font-semibold ${
                                isDone ? 'text-coffee' : 'text-coffee/30'
                              }`}>
                                {step}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Items Purchased */}
                    <div className="border-t border-coffee/10 pt-4 text-xs space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-coffee/40 block font-semibold">Items in this Package</span>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-cream border border-coffee/5 p-3 rounded-xl shadow-inner">
                          <div className="flex items-center space-x-3">
                            <img src={item.product.image} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover bg-white" />
                            <div>
                              <p className="font-semibold text-coffee line-clamp-1">{item.product.name}</p>
                              <span className="text-[10px] text-coffee/40">{item.product.origin.split(' (')[0]}</span>
                            </div>
                          </div>
                          <span className="text-[#D91F1F] font-bold">{item.quantity}x</span>
                        </div>
                      ))}
                    </div>

                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: MY WISHLIST */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="font-playfair text-2xl font-bold text-coffee mb-8">Your Wishlist</h2>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12 text-coffee/50 flex flex-col items-center">
                  <Heart className="w-10 h-10 text-[#D91F1F]/20 mb-3" />
                  <p className="text-sm">Your wishlist is currently empty.</p>
                  <Link to="/shop" className="text-xs text-[#D91F1F] uppercase tracking-widest font-semibold mt-4 hover:text-[#B51717] transition-colors">
                    Find Some Coffees
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map((product) => (
                    <div key={product.id} className="relative group bg-white border border-coffee/5 rounded-xl overflow-hidden shadow-sm flex flex-col h-full justify-between">
                      {/* Remove Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/70 hover:bg-red-500/10 text-coffee hover:text-red-500 border border-coffee/10 transition-all"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Info & Click Area */}
                      <Link to={`/product/${product.id}`} className="block">
                        <img src={product.image} alt={product.name} className="w-full h-40 object-cover bg-cream" />
                        <div className="p-4">
                          <span className="text-[10px] uppercase text-[#D91F1F] block mb-1 font-bold">{product.roastLevel} Roast</span>
                          <h4 className="font-playfair font-bold text-coffee text-base hover:text-[#D91F1F] transition-colors line-clamp-1">{product.name}</h4>
                          <span className="text-[11px] text-coffee/50 line-clamp-1">{product.origin}</span>
                        </div>
                      </Link>

                      {/* Price / Add to Cart */}
                      <div className="p-4 border-t border-coffee/10 flex items-center justify-between mt-auto">
                        <span className="font-bold text-[#D91F1F] text-sm">${product.price.toFixed(2)}</span>
                        <button
                          onClick={() => addToCart(product, 1)}
                          className="bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-[9px] py-2 px-4 rounded-full transition-all"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PROFILE SETTINGS */}
          {activeTab === 'profile' && (
            <div className="space-y-10">
              
              {/* Profile details */}
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <h3 className="font-playfair text-xl font-bold text-coffee border-b border-coffee/10 pb-2.5">Edit Profile</h3>
                
                {profileSuccess && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-xs font-semibold">
                    {profileSuccess}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Display Name</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Email Address</label>
                    <input
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col space-y-1 md:col-span-2">
                    <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3 px-6 rounded-full transition-colors duration-300"
                >
                  Save Profile Changes
                </button>
              </form>

              {/* Password update */}
              <form onSubmit={handlePasswordSubmit} className="space-y-4 pt-6 border-t border-coffee/10">
                <h3 className="font-playfair text-xl font-bold text-coffee border-b border-coffee/10 pb-2.5 flex items-center">
                  <Key className="w-5 h-5 mr-2 text-[#C9A227]" />
                  Change Account Password
                </h3>

                {pwSuccess && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-xs font-semibold">
                    {pwSuccess}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Current Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={pwForm.oldPw}
                      onChange={(e) => setPwForm({ ...pwForm, oldPw: e.target.value })}
                      className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">New Secure Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={pwForm.newPw}
                      onChange={(e) => setPwForm({ ...pwForm, newPw: e.target.value })}
                      className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3 px-6 rounded-full transition-colors duration-300"
                >
                  Change Account Password
                </button>
              </form>

            </div>
          )}

          {/* TAB 4: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-coffee/10 pb-4">
                <h2 className="font-playfair text-2xl font-bold text-coffee">Manage Addresses</h2>
                <button
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="flex items-center space-x-2 bg-[#D91F1F] hover:bg-[#B51717] text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New</span>
                </button>
              </div>

              {/* Conditional Address Form */}
              {showAddressForm && (
                <form onSubmit={handleAddressSubmit} className="p-5 border border-coffee/10 rounded-2xl bg-white space-y-4 shadow-inner">
                  <h4 className="font-playfair font-bold text-coffee">Add Address Entry</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col space-y-1 md:col-span-2">
                      <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Address Type</label>
                      <select
                        value={addressForm.type}
                        onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value })}
                        className="bg-white border border-coffee/15 text-coffee px-3 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                      >
                        <option value="Home">Home Address</option>
                        <option value="Office">Office / Business</option>
                        <option value="Billing">Billing Address</option>
                      </select>
                    </div>
                    <div className="flex flex-col space-y-1 md:col-span-3">
                      <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Street Address</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 100 Astro Way"
                        value={addressForm.street}
                        onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                        className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                      />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">City</label>
                      <input
                        type="text"
                        required
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                        className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                      />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">State / Province</label>
                      <input
                        type="text"
                        required
                        value={addressForm.state}
                        onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                        className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                      />
                    </div>
                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Postal / ZIP Code</label>
                      <input
                        type="text"
                        required
                        value={addressForm.zip}
                        onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })}
                        className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-[#D91F1F] text-white hover:bg-[#B51717] font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-full transition-colors shadow-md"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(false)}
                      className="border border-coffee/35 text-coffee hover:bg-coffee hover:text-white font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-full transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Address List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div key={addr.id} className="border border-coffee/10 p-5 rounded-2xl bg-white relative flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="bg-[#C9A227]/10 text-[#C9A227] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                          {addr.type}
                        </span>
                        {/* Remove only if there are other addresses */}
                        {user.addresses.length > 1 && (
                          <button
                            onClick={() => removeAddress(addr.id)}
                            className="text-coffee/35 hover:text-red-500 p-1 rounded transition-colors"
                            title="Delete Address"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-coffee/85 leading-relaxed font-bold">{addr.street}</p>
                      <p className="text-xs text-coffee/60 leading-relaxed mt-0.5">
                        {addr.city}, {addr.state} {addr.zip}
                      </p>
                    </div>
                    <span className="text-[10px] text-coffee/40 uppercase tracking-widest font-semibold mt-4">
                      Default Shipping Destination
                    </span>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

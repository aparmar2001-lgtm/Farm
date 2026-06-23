import React, { useState, useMemo } from "react";
import { Leaf, ShoppingBasket, X, Plus, Minus, ArrowLeft, Check, MapPin, Phone, ChevronRight } from "lucide-react";

const PRODUCTS = [
  {
    id: "p1",
    name: "A2 Desi Cow Ghee",
    category: "Ghee",
    price: 1100,
    unit: "500 ml",
    tag: "A2 Bilona",
    blurb: "Hand-churned from A2 cow milk, slow and traditional.",
    color: "#E8DFC9",
  },
  {
    id: "p2",
    name: "A2 Desi Cow Ghee",
    category: "Ghee",
    price: 2200,
    unit: "1 L",
    tag: "A2 Bilona",
    blurb: "Hand-churned from A2 cow milk, slow and traditional.",
    color: "#E8DFC9",
  },
  {
    id: "p3",
    name: "High Protein Laddoo",
    category: "Snacks",
    price: null,
    unit: "pack",
    tag: "High Protein",
    blurb: "A wholesome bite packed with farm-grown protein.",
    color: "#8B5A2B",
  },
  {
    id: "p4",
    name: "Red Rice Snack",
    category: "Snacks",
    price: null,
    unit: "pack",
    tag: "Single Origin",
    blurb: "Crunchy, roasted, made from heirloom red rice.",
    color: "#4A2E1E",
  },
  {
    id: "p5",
    name: "White Rice Snack",
    category: "Snacks",
    price: null,
    unit: "pack",
    tag: "Farm Fresh",
    blurb: "A light, crisp snack from locally grown rice.",
    color: "#C9A66B",
  },
  {
    id: "p6",
    name: "Mango Pickle",
    category: "Pickles",
    price: null,
    unit: "jar",
    tag: "Homestyle",
    blurb: "Tangy and spiced, pickled the traditional way.",
    color: "#8B5A2B",
  },
  {
    id: "p7",
    name: "Lemon Pickle",
    category: "Pickles",
    price: null,
    unit: "jar",
    tag: "Homestyle",
    blurb: "Sharp, citrusy, and slow-fermented in the sun.",
    color: "#C9A66B",
  },
  {
    id: "p8",
    name: "Mixed Vegetable Pickle",
    category: "Pickles",
    price: null,
    unit: "jar",
    tag: "Homestyle",
    blurb: "A medley of seasonal vegetables, pickled fresh.",
    color: "#4A2E1E",
  },
];

const CATEGORIES = ["All", "Ghee", "Snacks", "Pickles"];

function Badge({ children, tone = "dark" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide uppercase ${
        tone === "dark"
          ? "bg-[#4A2E1E] text-[#FAF6EE]"
          : "bg-[#E8DFC9] text-[#4A2E1E]"
      }`}
    >
      {children}
    </span>
  );
}

function StampBadge({ text }) {
  return (
    <div className="relative shrink-0 w-16 h-16 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#4A2E1E" strokeWidth="1.5" strokeDasharray="2 3" />
      </svg>
      <span className="text-[9px] font-semibold tracking-widest uppercase text-[#4A2E1E] text-center leading-tight px-2">
        {text}
      </span>
    </div>
  );
}

function ProductCard({ product, onAdd, qtyInCart }) {
  return (
    <div className="group rounded-2xl bg-[#FFFDF9] border border-[#E8DFC9] overflow-hidden hover:shadow-lg hover:shadow-[#4A2E1E]/5 transition-shadow duration-300">
      <div
        className="h-36 flex items-center justify-center relative"
        style={{ backgroundColor: product.color + "33" }}
      >
        <Leaf size={40} strokeWidth={1.2} color="#4A2E1E" />
        <div className="absolute top-3 left-3">
          <Badge tone="light">{product.category}</Badge>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg text-[#2D2014] leading-snug">{product.name}</h3>
          <StampBadge text={product.tag} />
        </div>
        <p className="text-sm text-[#6B5A47] mt-1 mb-3">{product.blurb}</p>
        <div className="flex items-center justify-between">
          <div>
            {product.price != null ? (
              <>
                <span className="font-serif text-xl text-[#4A2E1E]">₹{product.price}</span>
                <span className="text-xs text-[#8B7A65] ml-1">/ {product.unit}</span>
              </>
            ) : (
              <span className="text-xs text-[#8B7A65] italic">Price coming soon · {product.unit}</span>
            )}
          </div>
          <button
            onClick={() => onAdd(product)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#4A2E1E] text-[#FAF6EE] px-4 py-2 text-sm font-medium hover:bg-[#2D2014] transition-colors"
          >
            <Plus size={15} />
            {qtyInCart > 0 ? `Added (${qtyInCart})` : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, onUpdateQty, onCheckout, total, hasUnpricedItems }) {
  return (
    <div
      className={`fixed inset-0 z-40 transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-[#FAF6EE] shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8DFC9]">
          <h2 className="font-serif text-xl text-[#2D2014]">Your Basket</h2>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#E8DFC9]">
            <X size={20} color="#4A2E1E" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-[#8B7A65]">
              <ShoppingBasket size={36} className="mx-auto mb-3 opacity-50" />
              <p className="text-sm">Your basket is empty.</p>
              <p className="text-sm">Pick something fresh from the farm.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.color + "33" }}
                  >
                    <Leaf size={20} color="#4A2E1E" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#2D2014] truncate">{item.name}</p>
                    <p className="text-xs text-[#8B7A65]">
                      {item.price != null ? `₹${item.price} / ${item.unit}` : `Price coming soon · ${item.unit}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 bg-[#E8DFC9] rounded-full px-1">
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="p-1.5 hover:bg-[#4A2E1E]/10 rounded-full"
                    >
                      <Minus size={13} color="#4A2E1E" />
                    </button>
                    <span className="text-sm w-4 text-center text-[#2D2014]">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="p-1.5 hover:bg-[#4A2E1E]/10 rounded-full"
                    >
                      <Plus size={13} color="#4A2E1E" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-[#E8DFC9] bg-[#FFFDF9]">
            {hasUnpricedItems && (
              <p className="text-xs text-[#8B5A2B] mb-3">
                Some items don't have a price yet — they're included but not added to the subtotal below.
              </p>
            )}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-[#6B5A47]">Subtotal</span>
              <span className="font-serif text-lg text-[#2D2014]">₹{total}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full rounded-full bg-[#4A2E1E] text-[#FAF6EE] py-3 font-medium flex items-center justify-center gap-2 hover:bg-[#2D2014] transition-colors"
            >
              Checkout <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CheckoutView({ cart, total, onBack, onPlaceOrder }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [placing, setPlacing] = useState(false);

  const valid = form.name.trim() && form.phone.trim().length >= 10 && form.address.trim();

  const handlePlace = () => {
    if (!valid) return;
    setPlacing(true);
    setTimeout(() => {
      onPlaceOrder(form);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE]">
      <div className="max-w-2xl mx-auto px-5 py-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-[#4A2E1E] mb-6 hover:underline"
        >
          <ArrowLeft size={15} /> Back to store
        </button>

        <h1 className="font-serif text-3xl text-[#2D2014] mb-1">Checkout</h1>
        <p className="text-sm text-[#8B7A65] mb-8">Tell us where the harvest should go.</p>

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-8">
          <div>
            <div className="space-y-4 mb-8">
              <div>
                <label className="text-xs uppercase tracking-wide text-[#8B7A65] font-medium">Full name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF9] px-4 py-3 text-sm text-[#2D2014] focus:outline-none focus:ring-2 focus:ring-[#4A2E1E]/30"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-[#8B7A65] font-medium">Phone number</label>
                <div className="relative mt-1.5">
                  <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B7A65]" />
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF9] pl-10 pr-4 py-3 text-sm text-[#2D2014] focus:outline-none focus:ring-2 focus:ring-[#4A2E1E]/30"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wide text-[#8B7A65] font-medium">Delivery address</label>
                <div className="relative mt-1.5">
                  <MapPin size={15} className="absolute left-4 top-3.5 text-[#8B7A65]" />
                  <textarea
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="House no, street, area, city, pincode"
                    rows={3}
                    className="w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF9] pl-10 pr-4 py-3 text-sm text-[#2D2014] focus:outline-none focus:ring-2 focus:ring-[#4A2E1E]/30 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-[#C9A66B] bg-[#E8DFC9]/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#4A2E1E] mb-1">Payment</p>
              <p className="text-sm text-[#6B5A47]">
                Razorpay checkout connects here once your merchant account is live. For now, placing an order
                confirms the details above without charging a card.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DFC9] bg-[#FFFDF9] p-5 h-fit">
            <h2 className="font-serif text-lg text-[#2D2014] mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-[#6B5A47]">
                    {item.name} <span className="text-[#8B7A65]">× {item.qty}</span>
                  </span>
                  <span className="text-[#2D2014]">
                    {item.price != null ? `₹${item.price * item.qty}` : "TBD"}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#E8DFC9] pt-3 flex justify-between">
              <span className="text-sm font-medium text-[#2D2014]">Total</span>
              <span className="font-serif text-xl text-[#4A2E1E]">₹{total}</span>
            </div>
            <button
              onClick={handlePlace}
              disabled={!valid || placing}
              className={`w-full mt-5 rounded-full py-3 font-medium flex items-center justify-center gap-2 transition-colors ${
                valid && !placing
                  ? "bg-[#4A2E1E] text-[#FAF6EE] hover:bg-[#2D2014]"
                  : "bg-[#E8DFC9] text-[#8B7A65] cursor-not-allowed"
              }`}
            >
              {placing ? "Placing order…" : "Place order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfirmationView({ onContinue }) {
  return (
    <div className="min-h-screen bg-[#FAF6EE] flex items-center justify-center px-5">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-full bg-[#4A2E1E] flex items-center justify-center mx-auto mb-5">
          <Check size={28} color="#FAF6EE" />
        </div>
        <h1 className="font-serif text-2xl text-[#2D2014] mb-2">Order placed</h1>
        <p className="text-sm text-[#6B5A47] mb-7">
          Thanks for supporting The Farm. We'll reach out to confirm delivery timing.
        </p>
        <button
          onClick={onContinue}
          className="rounded-full bg-[#4A2E1E] text-[#FAF6EE] px-6 py-2.5 text-sm font-medium hover:bg-[#2D2014]"
        >
          Back to store
        </button>
      </div>
    </div>
  );
}

export default function FarmStore() {
  const [cartMap, setCartMap] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [view, setView] = useState("store");

  const cart = useMemo(
    () =>
      Object.values(cartMap)
        .filter((item) => item.qty > 0)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [cartMap]
  );

  const total = cart.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const hasUnpricedItems = cart.some((item) => item.price == null);

  const handleAdd = (product) => {
    setCartMap((prev) => {
      const existing = prev[product.id];
      return {
        ...prev,
        [product.id]: { ...product, qty: (existing?.qty || 0) + 1 },
      };
    });
  };

  const handleUpdateQty = (id, qty) => {
    setCartMap((prev) => ({
      ...prev,
      [id]: { ...prev[id], qty: Math.max(0, qty) },
    }));
  };

  const filteredProducts =
    activeCategory === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);

  if (view === "checkout") {
    return (
      <CheckoutView
        cart={cart}
        total={total}
        onBack={() => setView("store")}
        onPlaceOrder={() => setView("confirmed")}
      />
    );
  }

  if (view === "confirmed") {
    return (
      <ConfirmationView
        onContinue={() => {
          setCartMap({});
          setView("store");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6EE]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#FAF6EE]/95 backdrop-blur-sm border-b border-[#E8DFC9]">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#4A2E1E] flex items-center justify-center">
              <Leaf size={18} color="#FAF6EE" />
            </div>
            <div>
              <p className="font-serif text-lg text-[#2D2014] leading-none">the farm</p>
              <p className="text-[10px] tracking-widest uppercase text-[#8B7A65] leading-none mt-0.5">
                by gharelu.bake
              </p>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 rounded-full hover:bg-[#E8DFC9] transition-colors"
          >
            <ShoppingBasket size={22} color="#4A2E1E" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#4A2E1E] text-[#FAF6EE] text-[10px] flex items-center justify-center font-medium">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 pt-14 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Badge>Organic · Hand-Picked · Honest</Badge>
            <h1 className="font-serif text-4xl md:text-5xl text-[#2D2014] mt-5 leading-[1.1]">
              From the soil to your kitchen,<br />nothing in between.
            </h1>
            <p className="text-[#6B5A47] mt-5 text-base max-w-md">
              Grains, ghee, oils, and produce sourced directly from small organic farms.
              No middlemen, no shortcuts — just what the land actually gives.
            </p>
            <button
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4A2E1E] text-[#FAF6EE] px-6 py-3 text-sm font-medium hover:bg-[#2D2014] transition-colors"
            >
              Shop the harvest <ChevronRight size={16} />
            </button>
          </div>
          <div className="relative flex justify-center">
            <div
              className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#E8DFC9" }}
            >
              <div className="text-center">
                <p className="font-serif text-5xl text-[#4A2E1E] leading-none">the</p>
                <p className="font-serif text-6xl text-[#4A2E1E] leading-none -mt-1">farm</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#8B5A2B] mt-2">
                  by gharelu.bake
                </p>
              </div>
            </div>
            <svg viewBox="0 0 320 320" className="absolute inset-0 w-64 h-64 md:w-80 md:h-80 animate-spin-slow" style={{ animationDuration: "40s" }}>
              <circle cx="160" cy="160" r="150" fill="none" stroke="#C9A66B" strokeWidth="1" strokeDasharray="3 6" />
            </svg>
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section id="shop" className="max-w-6xl mx-auto px-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-[#4A2E1E] text-[#FAF6EE]"
                  : "bg-[#E8DFC9] text-[#4A2E1E] hover:bg-[#dcceaa]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-6xl mx-auto px-5 pb-20 pt-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAdd}
              qtyInCart={cartMap[product.id]?.qty || 0}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8DFC9] bg-[#F2ECDC]">
        <div className="max-w-6xl mx-auto px-5 py-8 text-center">
          <p className="font-serif text-lg text-[#4A2E1E]">the farm by gharelu.bake</p>
          <p className="text-xs text-[#8B7A65] mt-1">Organic goods, delivered honestly.</p>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        total={total}
        hasUnpricedItems={hasUnpricedItems}
        onCheckout={() => {
          setCartOpen(false);
          setView("checkout");
        }}
      />
    </div>
  );
}

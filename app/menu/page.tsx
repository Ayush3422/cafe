"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingBag, Plus, Trash2, ArrowLeft, X, CreditCard, QrCode, Wallet, Building2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/* ─── Image With Fallback ─── */
function ImageWithFallback({ src, alt, ...rest }: any) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <Image
      {...rest}
      src={imgSrc}
      alt={alt}
      onError={() => {
        setImgSrc("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80");
      }}
    />
  );
}

/* ─── Payment Modal ─── */
function PaymentModal({ onClose, total, onClearCart }: { onClose: () => void; total: number; onClearCart: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePay = () => {
    if (!selected) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setIsSuccess(true);
      onClearCart();
    }, 2000);
  };

  const methods = [
    { id: "reception", label: "Pay at Reception", icon: Building2, desc: "Pay when you pick up your order" },
    { id: "qr", label: "Scan QR Code", icon: QrCode, desc: "Scan & pay instantly" },
    { id: "upi", label: "Pay via UPI", icon: Wallet, desc: "Use any UPI app" },
  ];

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-coffee-900 text-cream p-8 rounded-3xl w-full max-w-md shadow-glass border border-white/10 text-center relative"
        >
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
            className="w-20 h-20 bg-warmOrange/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={40} className="text-warmOrange" />
          </motion.div>
          <h2 className="text-3xl font-playfair mb-3 text-softGold">Thank You!</h2>
          <p className="text-cream/70 mb-8 leading-relaxed">
            Your order has been successfully placed. We're getting it ready for you!
          </p>
          <button
            onClick={onClose}
            className="w-full bg-warmOrange text-coffee-900 py-4 rounded-xl font-bold text-lg hover:bg-softGold transition-all duration-300 shadow-md"
          >
            Back to Menu
          </button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-coffee-900 text-cream p-8 rounded-3xl w-full max-w-md shadow-glass border border-white/10 relative"
      >
        <button onClick={onClose} className="absolute top-5 right-5 text-cream/40 hover:text-warmOrange transition-colors">
          <X size={22} />
        </button>

        <h2 className="text-2xl font-playfair mb-1 text-softGold">Payment</h2>
        <p className="text-cream/50 text-sm mb-6">Total: <span className="text-warmOrange font-bold text-lg">${total.toFixed(2)}</span></p>

        <div className="space-y-3 mb-6">
          {methods.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelected(m.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-left ${
                selected === m.id
                  ? "border-warmOrange bg-warmOrange/10"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${selected === m.id ? "bg-warmOrange text-coffee-900" : "bg-white/10 text-warmOrange"}`}>
                <m.icon size={20} />
              </div>
              <div>
                <span className="block font-medium">{m.label}</span>
                <span className="text-cream/40 text-xs">{m.desc}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Conditional details */}
        <AnimatePresence mode="wait">
          {selected === "reception" && (
            <motion.div key="reception" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <p className="text-cream/70 text-sm">Show your order number at the reception counter to complete payment.</p>
              </div>
            </motion.div>
          )}
          {selected === "qr" && (
            <motion.div key="qr" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center">
                <p className="text-cream/70 text-sm mb-3">Scan with any payment app</p>
                <div className="w-44 h-44 bg-white rounded-xl flex items-center justify-center">
                  <QrCode size={120} className="text-coffee-900" />
                </div>
              </div>
            </motion.div>
          )}
          {selected === "upi" && (
            <motion.div key="upi" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center space-y-2">
                <p className="text-cream/70 text-sm">Send payment to</p>
                <code className="block bg-warmOrange/10 text-warmOrange px-4 py-2 rounded-xl font-mono text-lg">velvetbrew@upi</code>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          disabled={!selected || processing}
          onClick={handlePay}
          className="w-full bg-warmOrange text-coffee-900 py-4 rounded-xl font-bold text-lg hover:bg-softGold transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {processing ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-6 h-6 border-2 border-coffee-900 border-t-transparent rounded-full" />
          ) : (
            <>
              <CreditCard size={20} />
              {selected ? "Confirm & Pay" : "Select a method"}
            </>
          )}
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── Menu Data ─── */
const MENU_ITEMS = [
  { id: "c1", category: "Coffee", name: "Velvet Espresso", desc: "A double shot of our signature dark roast.", price: 3.50, image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80" },
  { id: "c2", category: "Coffee", name: "Signature Americano", desc: "Rich espresso stretched with filtered hot water.", price: 4.00, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=500&q=80" },
  { id: "c3", category: "Coffee", name: "Classic Cappuccino", desc: "Equal parts espresso, steamed milk, and dense foam.", price: 4.50, image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80" },
  { id: "c4", category: "Coffee", name: "Vanilla Bean Latte", desc: "Smooth latte with real Madagascar vanilla bean.", price: 5.50, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80" },
  { id: "c5", category: "Coffee", name: "Flat White", desc: "Micro-foamed milk poured over a ristretto shot.", price: 4.75, image: "https://images.unsplash.com/photo-1574096079513-d8259312b78a?auto=format&fit=crop&w=500&q=80" },
  { id: "c6", category: "Coffee", name: "Dark Chocolate Mocha", desc: "Espresso with premium dark cocoa and steamed milk.", price: 5.75, image: "https://images.unsplash.com/photo-1596078841242-12f73dc697c6?auto=format&fit=crop&w=500&q=80" },
  { id: "c7", category: "Coffee", name: "Caramel Macchiato", desc: "Vanilla milk marked with espresso and caramel drizzle.", price: 5.50, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=500&q=80" },
  { id: "c8", category: "Coffee", name: "12-Hour Cold Brew", desc: "Steeped overnight for a bold, smooth finish.", price: 5.00, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80" },
  { id: "c9", category: "Coffee", name: "Vanilla Affogato", desc: "A scoop of vanilla gelato drowned in hot espresso.", price: 6.50, image: "https://images.unsplash.com/photo-1595981267035-7b04d84b5115?auto=format&fit=crop&w=500&q=80" },
  { id: "c10", category: "Coffee", name: "Pour Over V60", desc: "Hand-poured single-origin filter coffee.", price: 6.00, image: "https://images.unsplash.com/photo-1495474472201-4034b07fb8d4?auto=format&fit=crop&w=500&q=80" },
  { id: "t1", category: "Tea", name: "Earl Grey Reserve", desc: "Black tea infused with premium bergamot oil.", price: 4.00, image: "https://images.unsplash.com/photo-1594910260429-0524ce80a153?auto=format&fit=crop&w=500&q=80" },
  { id: "t2", category: "Tea", name: "English Breakfast", desc: "A robust, full-bodied morning classic.", price: 3.75, image: "https://images.unsplash.com/photo-1563822249548-9a72b6353cad?auto=format&fit=crop&w=500&q=80" },
  { id: "t3", category: "Tea", name: "Chamomile Blossoms", desc: "Caffeine-free herbal tea with sweet floral notes.", price: 4.00, image: "https://images.unsplash.com/photo-1576092768241-dec231879bfc?auto=format&fit=crop&w=500&q=80" },
  { id: "t4", category: "Tea", name: "Peppermint Crema", desc: "Refreshing mint tea served with a touch of honey.", price: 4.00, image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=500&q=80" },
  { id: "t5", category: "Tea", name: "Matcha Green Latte", desc: "Ceremonial grade matcha whisked with oat milk.", price: 5.50, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=500&q=80" },
  { id: "t6", category: "Tea", name: "Spiced Chai Latte", desc: "Black tea, aromatic spices, and steamed milk.", price: 5.00, image: "https://images.unsplash.com/photo-1578895048601-523e0ec028dc?auto=format&fit=crop&w=500&q=80" },
  { id: "t7", category: "Tea", name: "Jasmine Pearls", desc: "Hand-rolled green tea infused with jasmine flowers.", price: 4.50, image: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=500&q=80" },
  { id: "t8", category: "Tea", name: "Oolong Orchid", desc: "Partially oxidized tea with a complex, fruity flavor.", price: 4.50, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80" },
  { id: "t9", category: "Tea", name: "Iced Peach Nectar", desc: "Cold-brewed black tea shaken with peach syrup.", price: 4.75, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=500&q=80" },
  { id: "t10", category: "Tea", name: "Rooibos Vanilla", desc: "South African red bush tea with pure vanilla extract.", price: 4.50, image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=500&q=80" },
  { id: "d1", category: "Desserts", name: "Classic Tiramisu", desc: "Espresso-soaked ladyfingers with mascarpone cream.", price: 7.50, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=500&q=80" },
  { id: "d2", category: "Desserts", name: "NY Style Cheesecake", desc: "Rich and creamy with a graham cracker crust.", price: 6.50, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80" },
  { id: "d3", category: "Desserts", name: "Molten Lava Cake", desc: "Warm chocolate cake with a gooey dark chocolate center.", price: 8.00, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80" },
  { id: "d4", category: "Desserts", name: "Artisan Macarons", desc: "Set of three delicate French almond meringues.", price: 6.00, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=500&q=80" },
  { id: "d5", category: "Desserts", name: "Lemon Meringue Tart", desc: "Tangy lemon curd topped with toasted meringue.", price: 6.50, image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80" },
  { id: "d6", category: "Desserts", name: "Red Velvet Cupcake", desc: "Moist cocoa cake topped with cream cheese frosting.", price: 4.50, image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=500&q=80" },
  { id: "d7", category: "Desserts", name: "Butter Croissant", desc: "Flaky, buttery, and baked fresh daily.", price: 4.00, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80" },
  { id: "d8", category: "Desserts", name: "Espresso Brownie", desc: "Fudgy dark chocolate brownie infused with espresso.", price: 5.00, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=500&q=80" },
  { id: "d9", category: "Desserts", name: "Vanilla Panna Cotta", desc: "Silky Italian cream dessert with berry compote.", price: 7.00, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80" },
  { id: "d10", category: "Desserts", name: "Cinnamon Swirl Roll", desc: "Warm sweet dough filled with cinnamon and brown sugar.", price: 5.50, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=500&q=80" },
  { id: "s1", category: "Sandwiches", name: "Caprese Panini", desc: "Fresh mozzarella, tomatoes, and basil pesto on ciabatta.", price: 8.50, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80" },
  { id: "s2", category: "Sandwiches", name: "Turkey Club", desc: "Roast turkey, bacon, lettuce, and mayo on toasted sourdough.", price: 9.50, image: "https://images.unsplash.com/photo-1619860860774-1e2e17343432?auto=format&fit=crop&w=500&q=80" },
  { id: "s3", category: "Sandwiches", name: "Artisan BLT", desc: "Thick-cut bacon, heirloom tomatoes, and crisp lettuce.", price: 8.00, image: "https://images.unsplash.com/photo-1553909489-cd47cebebea8?auto=format&fit=crop&w=500&q=80" },
  { id: "s4", category: "Sandwiches", name: "Truffle Grilled Cheese", desc: "Aged cheddar and gruyere with a hint of truffle oil.", price: 7.50, image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=500&q=80" },
  { id: "s5", category: "Sandwiches", name: "Chicken Avocado", desc: "Grilled chicken breast, smashed avocado, and spinach.", price: 10.00, image: "https://images.unsplash.com/photo-1628191010210-a59de33e5941?auto=format&fit=crop&w=500&q=80" },
  { id: "s6", category: "Sandwiches", name: "Spicy Tuna Wrap", desc: "House-made tuna salad with jalapeños in a spinach wrap.", price: 8.50, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0224?auto=format&fit=crop&w=500&q=80" },
  { id: "s7", category: "Sandwiches", name: "Egg Salad Croissant", desc: "Creamy egg salad served in a buttery, flaky croissant.", price: 7.00, image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=80" },
  { id: "s8", category: "Sandwiches", name: "Vegan Hummus Wrap", desc: "Roasted red pepper hummus, cucumbers, and mixed greens.", price: 8.00, image: "https://images.unsplash.com/photo-1655845524317-068d8ffbd807?auto=format&fit=crop&w=500&q=80" },
  { id: "s9", category: "Sandwiches", name: "Pulled BBQ Jackfruit", desc: "Smoky vegan pulled jackfruit with crunchy slaw on a bun.", price: 9.00, image: "https://images.unsplash.com/photo-1627308595229-7830f5c92f9f?auto=format&fit=crop&w=500&q=80" },
  { id: "s10", category: "Sandwiches", name: "Pastrami on Rye", desc: "Warm pastrami, deli mustard, and swiss on marbled rye.", price: 11.00, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80" },
];

/* ─── Main Page ─── */
export default function MenuPage() {
  const [activeTab, setActiveTab] = useState("Coffee");
  const [showPayment, setShowPayment] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const { items, addItem, removeItem, clearCart } = useCartStore();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = subtotal * 0.18;
  const delivery = subtotal > 0 ? 2.99 : 0;
  const total = subtotal + gst + delivery;

  return (
    <div className="min-h-screen bg-coffee-900 text-cream pt-24 px-4 md:px-8 pb-12 flex flex-col lg:flex-row gap-8">
      {/* Menu Area */}
      <div className="flex-1">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-cream/70 hover:bg-warmOrange hover:text-coffee-900 hover:border-warmOrange transition-all duration-300 group shadow-glass"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium pr-2">Back to Home</span>
        </Link>

        <h1 className="font-playfair text-5xl text-softGold mb-8">Our Menu</h1>

        {/* Categories */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
          {["Coffee", "Tea", "Desserts", "Sandwiches"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2 rounded-full font-medium transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "bg-warmOrange text-coffee-900 shadow-md"
                  : "bg-white/5 text-cream hover:bg-white/10 border border-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {MENU_ITEMS.filter((i) => i.category === activeTab).map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-glass flex flex-col group"
            >
              <div className="h-56 relative overflow-hidden bg-coffee-800 w-full">
                <ImageWithFallback src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-playfair text-2xl mb-2">{item.name}</h3>
                <p className="text-sm text-cream/70 mb-6 flex-1 tracking-wide leading-relaxed">{item.desc}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-inter text-2xl font-bold text-softGold">${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => addItem({ ...item, quantity: 1, image: item.image })}
                    className="bg-warmOrange p-3 rounded-full text-coffee-900 hover:bg-softGold hover:rotate-90 transition-all duration-300 shadow-lg"
                  >
                    <Plus size={20} strokeWidth={3} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Cart Floating Bar */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-coffee-900/95 backdrop-blur-md border-t border-white/10 z-40 lg:hidden flex justify-between items-center shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <div>
            <p className="text-warmOrange font-playfair text-xl font-bold">${total.toFixed(2)}</p>
            <p className="text-cream/60 text-sm font-medium">{items.length} item{items.length !== 1 && 's'}</p>
          </div>
          <button
            onClick={() => setShowMobileCart(true)}
            className="bg-warmOrange px-8 py-3 rounded-xl text-coffee-900 font-bold shadow-md hover:bg-softGold transition-all flex items-center gap-2"
          >
            <ShoppingBag size={18} />
            View Cart
          </button>
        </div>
      )}

      {/* Cart Sidebar / Mobile Modal */}
      <aside className={`
        fixed inset-0 z-50 bg-coffee-900/95 lg:bg-transparent lg:z-0
        transition-transform duration-300 ease-out flex flex-col p-4
        ${showMobileCart ? 'translate-y-0' : 'translate-y-full'}
        lg:translate-y-0 lg:static lg:w-[400px] lg:h-[calc(100vh-8rem)] lg:block lg:sticky lg:top-24 lg:p-0
      `}>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-glass rounded-3xl p-6 h-full flex flex-col relative pt-14 lg:pt-6">
          <button 
            onClick={() => setShowMobileCart(false)} 
            className="lg:hidden absolute top-6 right-6 text-cream/50 hover:text-warmOrange bg-white/5 rounded-full p-2"
          >
            <X size={20} />
          </button>
          
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <ShoppingBag className="text-warmOrange" size={28} />
            <h2 className="font-playfair text-3xl font-semibold tracking-wide">Your Cart</h2>
          </div>

          <div className="flex-1 overflow-y-auto mb-6 pr-2 custom-scrollbar">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-cream/40 opacity-70">
                <ShoppingBag size={48} className="mb-4" />
                <p className="text-lg">Your cart is empty.</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex justify-between items-center mb-6 p-4 bg-white/5 rounded-2xl border border-white/10 shadow-sm relative group">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shadow-md">
                      <ImageWithFallback src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div>
                      <span className="block font-playfair text-lg leading-tight mb-1">{item.name}</span>
                      <span className="text-cream/60 font-medium text-sm">${item.price.toFixed(2)} x {item.quantity}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-cream/40 hover:text-red-400 transition-colors p-2">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Totals */}
          <div className="bg-black/20 rounded-2xl p-5 border border-white/5 text-sm font-medium tracking-wide">
            <div className="flex justify-between text-cream/70 mb-3"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-cream/70 mb-3"><span>GST (18%)</span><span>${gst.toFixed(2)}</span></div>
            <div className="flex justify-between text-cream/70 mb-5 pb-5 border-b border-white/10"><span>Delivery</span><span>${delivery.toFixed(2)}</span></div>
            <div className="flex justify-between text-2xl font-playfair text-softGold font-bold drop-shadow-sm"><span>Total</span><span>${total.toFixed(2)}</span></div>

            <button
              onClick={() => {
                setShowPayment(true);
                setShowMobileCart(false);
              }}
              disabled={items.length === 0}
              className="w-full bg-warmOrange text-coffee-900 py-4 rounded-xl font-bold mt-6 hover:bg-softGold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Proceed to Pay
            </button>
          </div>
        </div>
      </aside>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayment && <PaymentModal onClose={() => setShowPayment(false)} total={total} onClearCart={clearCart} />}
      </AnimatePresence>
    </div>
  );
}
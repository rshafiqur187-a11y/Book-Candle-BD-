import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder } = useStore();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState<"inside" | "outside">("inside");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bkash">("cod");

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    transactionId: '',
    senderNumber: ''
  });

  const shipping = deliveryZone === "inside" ? 80 : 130;
  const finalTotal = totalPrice + shipping;

  if (items.length === 0 && !isSuccess) {
    navigate("/store");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      addOrder({
        customerName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: deliveryZone === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka',
        total: finalTotal,
        items: items.map(item => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          coverImage: item.coverImage
        })),
        paymentMethod,
        transactionId: paymentMethod === 'bkash' ? formData.transactionId : undefined,
        senderNumber: paymentMethod === 'bkash' ? formData.senderNumber : undefined,
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="mx-auto w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="h-12 w-12" />
        </motion.div>
        <h1 className="font-serif text-4xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 mb-8 text-lg">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        <Link to="/store">
          <Button size="lg" className="rounded-full">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-orange mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </Link>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <h1 className="font-serif text-3xl font-bold mb-8">Checkout</h1>
          
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-bold text-xl border-b border-border pb-2">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input required placeholder="John" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input required placeholder="Doe" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input required type="tel" placeholder="01XXXXXXXXX" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input required type="email" placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Delivery Address</label>
                <Input required placeholder="House, Road, Area" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">City / Region</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={deliveryZone}
                  onChange={(e) => setDeliveryZone(e.target.value as "inside" | "outside")}
                >
                  <option value="inside">Inside Dhaka (৳80)</option>
                  <option value="outside">Outside Dhaka (৳130)</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-bold text-xl border-b border-border pb-2">Payment Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-brand-orange bg-brand-orange/5' : 'border-border hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="text-brand-orange focus:ring-brand-orange h-4 w-4" 
                  />
                  <span className="font-medium">Cash on Delivery</span>
                </label>
                
                <div className={`border rounded-lg transition-colors overflow-hidden ${paymentMethod === 'bkash' ? 'border-brand-orange bg-brand-orange/5' : 'border-border hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
                  <label className="flex items-center gap-3 p-4 cursor-pointer">
                    <input 
                      type="radio" 
                      name="payment" 
                      value="bkash" 
                      checked={paymentMethod === "bkash"}
                      onChange={() => setPaymentMethod("bkash")}
                      className="text-brand-orange focus:ring-brand-orange h-4 w-4" 
                    />
                    <span className="font-medium">bKash Payment</span>
                  </label>
                  
                  {paymentMethod === "bkash" && (
                    <div className="p-4 pt-0 space-y-4 mt-2">
                      <div className="bg-white dark:bg-gray-800 p-4 rounded-md text-sm border border-border">
                        <p className="mb-2">Please send <strong>৳{finalTotal}</strong> to our bKash Personal number:</p>
                        <p className="text-xl font-bold text-brand-orange tracking-wider mb-2">01917438909</p>
                        <p className="text-gray-500 text-xs">After sending the money, please fill in the details below to confirm your order.</p>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Your bKash Number (Sender)</label>
                        <Input required={paymentMethod === "bkash"} type="tel" placeholder="01XXXXXXXXX" value={formData.senderNumber} onChange={e => setFormData({...formData, senderNumber: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Transaction ID (TrxID)</label>
                        <Input required={paymentMethod === "bkash"} placeholder="8N7A6B5C4D" value={formData.transactionId} onChange={e => setFormData({...formData, transactionId: e.target.value})} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="w-full lg:w-96 shrink-0">
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.coverImage} alt={item.title} className="w-12 h-16 object-cover rounded shadow-sm" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium line-clamp-1">{item.title}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                    <p className="font-bold">৳{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-6 text-sm border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">৳{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">৳{shipping}</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-brand-orange">৳{finalTotal}</span>
              </div>
            </div>

            <Button
              type="submit"
              form="checkout-form"
              size="lg"
              className="w-full rounded-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Place Order"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

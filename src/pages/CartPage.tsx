import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
  const { state, removeFromCart, updateQuantity, cartTotal } = useCart();

  const shippingThreshold = 2000;
  const shippingCost = cartTotal >= shippingThreshold ? 0 : 100;
  const remainingForFreeShipping = shippingThreshold - cartTotal;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md mx-auto"
          >
            <ShoppingBag size={64} className="mx-auto text-muted-foreground mb-6" />
            <h1 className="heading-section mb-4">YOUR CART IS EMPTY</h1>
            <p className="body-large text-muted-foreground mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Button size="lg" asChild>
              <Link to="/shop">
                Start Shopping
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="heading-display mb-8"
        >
          YOUR CART
        </motion.h1>

        {/* Free Shipping Progress */}
        {remainingForFreeShipping > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-secondary rounded-lg p-4 mb-8"
          >
            <p className="text-sm mb-2">
              Add <span className="font-medium">৳{remainingForFreeShipping.toLocaleString()}</span> more to get{' '}
              <span className="font-medium text-accent">FREE SHIPPING</span>
            </p>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all"
                style={{ width: `${Math.min((cartTotal / shippingThreshold) * 100, 100)}%` }}
              />
            </div>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm text-muted-foreground uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Items */}
            {state.items.map((item, index) => (
              <motion.div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="grid grid-cols-12 gap-4 py-6 border-b border-border items-center"
              >
                {/* Product Info */}
                <div className="col-span-12 md:col-span-6 flex space-x-4">
                  <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                    <div className="w-24 h-32 bg-secondary rounded-lg overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-medium hover:text-accent transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.selectedSize} / {item.selectedColor}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="text-sm text-muted-foreground hover:text-destructive transition-colors mt-2 inline-flex items-center"
                    >
                      <X size={14} className="mr-1" />
                      Remove
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="col-span-4 md:col-span-2 text-center">
                  <span className="md:hidden text-sm text-muted-foreground mr-2">Price:</span>
                  <span className="font-medium">৳{item.product.price.toLocaleString()}</span>
                </div>

                {/* Quantity */}
                <div className="col-span-4 md:col-span-2 flex justify-center">
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                      className="p-2 hover:bg-secondary transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                      className="p-2 hover:bg-secondary transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="col-span-4 md:col-span-2 text-right">
                  <span className="md:hidden text-sm text-muted-foreground mr-2">Total:</span>
                  <span className="font-display text-lg">
                    ৳{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Continue Shopping */}
            <div className="pt-4">
              <Button variant="outline" asChild>
                <Link to="/shop">
                  <ArrowRight size={18} className="rotate-180 mr-2" />
                  Continue Shopping
                </Link>
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-secondary rounded-lg p-6 sticky top-24"
            >
              <h2 className="font-display text-2xl tracking-wider mb-6">ORDER SUMMARY</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>৳{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : `৳${shippingCost}`}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="font-display text-xl">৳{(cartTotal + shippingCost).toLocaleString()}</span>
                </div>
              </div>

              <Button size="lg" className="w-full" asChild>
                <Link to="/checkout">
                  Proceed to Checkout
                  <ArrowRight size={18} />
                </Link>
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Taxes calculated at checkout
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

const WishlistPage = () => {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof items[0]) => {
    addToCart(product, 1, product.sizes[0], product.colors[0].name);
  };

  const handleMoveAllToCart = () => {
    items.forEach((product) => {
      addToCart(product, 1, product.sizes[0], product.colors[0].name);
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md mx-auto"
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-muted-foreground" />
            </div>
            <h1 className="heading-section mb-4">YOUR WISHLIST IS EMPTY</h1>
            <p className="text-muted-foreground mb-8">
              Save your favorite items here to buy them later.
            </p>
            <Button variant="default" size="lg" asChild>
              <Link to="/shop">
                Start Shopping
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="heading-section">MY WISHLIST</h1>
              <p className="text-muted-foreground mt-2">
                {items.length} {items.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={clearWishlist}>
                <Trash2 size={18} className="mr-2" />
                Clear All
              </Button>
              <Button onClick={handleMoveAllToCart}>
                <ShoppingBag size={18} className="mr-2" />
                Add All to Cart
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Wishlist Items */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-secondary/50 rounded-xl overflow-hidden border border-border/50"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        removeFromWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-background/90 rounded-full hover:bg-red-500 hover:text-white transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <Heart size={18} className="fill-current" />
                    </button>
                  </div>
                </Link>

                <div className="p-4">
                  <p className="text-xs text-muted-foreground tracking-wider uppercase mb-1">
                    {product.category}
                  </p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-medium hover:text-accent transition-colors mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg">
                        ৳{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-muted-foreground line-through text-sm">
                          ৳{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      className="bg-accent hover:bg-accent/90"
                    >
                      <ShoppingBag size={16} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WishlistPage;

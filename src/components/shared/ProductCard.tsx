import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.sizes[0], product.colors[0].name);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary mb-4">
          {/* Product Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Overlay with Quick Actions */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-3">
              <button
                onClick={handleAddToCart}
                className="p-3 bg-background rounded-full shadow-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Add to cart"
              >
                <ShoppingBag size={20} />
              </button>
              <button
                onClick={handleWishlistToggle}
                className={cn(
                  "p-3 rounded-full shadow-lg transition-colors",
                  inWishlist 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-background hover:bg-accent hover:text-accent-foreground"
                )}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={20} className={cn(inWishlist && "fill-current")} />
              </button>
            </div>
          </div>

          {/* Wishlist Heart Icon (Always Visible if in Wishlist) */}
          {inWishlist && (
            <button
              onClick={handleWishlistToggle}
              className="absolute top-3 right-3 p-2 bg-accent text-accent-foreground rounded-full shadow-lg z-10"
              aria-label="Remove from wishlist"
            >
              <Heart size={16} className="fill-current" />
            </button>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {product.newArrival && (
              <span className="px-3 py-1 bg-foreground text-background text-xs font-medium tracking-wider uppercase rounded">
                New
              </span>
            )}
            {discountPercent > 0 && (
              <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium tracking-wider rounded">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Color Options Preview */}
          {product.colors.length > 1 && (
            <div className="absolute bottom-3 left-3 flex space-x-1">
              {product.colors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full border-2 border-background shadow-sm"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="w-4 h-4 rounded-full bg-background text-[10px] font-medium flex items-center justify-center shadow-sm">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground tracking-wider uppercase">
            {product.category}
          </p>
          <h3 className="font-medium text-foreground group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center space-x-2">
            <span className="font-display text-lg">৳{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

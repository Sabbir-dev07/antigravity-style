import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Shield, RotateCcw, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/shared/ProductCard';
import Newsletter from '@/components/shared/Newsletter';
import HeroSlider from '@/components/home/HeroSlider';
import { getBestSellers, getNewArrivals } from '@/data/products';

const HomePage = () => {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();

  const features = [
    { icon: Truck, title: 'Free Shipping', description: 'On orders over ৳2000' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure checkout' },
    { icon: RotateCcw, title: 'Easy Returns', description: '7-day return policy' },
    { icon: Sparkles, title: 'Premium Quality', description: 'Handcrafted excellence' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Features Bar */}
      <section className="bg-gradient-to-r from-secondary via-secondary/80 to-secondary py-10 border-y border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,hsl(var(--accent)/0.03)_50%,transparent_100%)]" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 group"
              >
                <div className="p-4 bg-accent/10 rounded-2xl group-hover:bg-accent/20 transition-colors duration-300">
                  <feature.icon size={28} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-display text-base tracking-wider">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-background relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.03)_0%,transparent_70%)]" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-accent font-medium tracking-[0.3em] uppercase text-sm mb-4">
              Explore
            </span>
            <h2 className="heading-section mb-4">SHOP BY CATEGORY</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {[
              { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop', path: '/shop?category=hoodies', count: '24 Items' },
              { name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop', path: '/shop?category=t-shirts', count: '36 Items' },
              { name: 'Pants', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop', path: '/shop?category=pants', count: '18 Items' },
              { name: 'Jackets', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop', path: '/shop?category=jackets', count: '12 Items' },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={category.path} className="group block relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <span className="text-accent text-xs font-medium tracking-widest uppercase mb-2 block">
                      {category.count}
                    </span>
                    <h3 className="font-display text-2xl lg:text-3xl text-primary-foreground tracking-wider">
                      {category.name}
                    </h3>
                    <div className="mt-4 flex items-center text-primary-foreground/80 text-sm group-hover:text-accent transition-colors">
                      <span className="relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-accent group-hover:after:w-full after:transition-all">
                        Shop Now
                      </span>
                      <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-14"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-accent font-medium tracking-[0.2em] uppercase text-sm mb-3">
                <Star size={16} className="fill-accent" />
                Just Dropped
              </span>
              <h2 className="heading-section mt-2">NEW ARRIVALS</h2>
            </div>
            <Link
              to="/shop?filter=new"
              className="inline-flex items-center text-foreground hover:text-accent transition-colors mt-6 md:mt-0 group font-medium"
            >
              View All Collection
              <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {newArrivals.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/95 shadow-2xl"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="grid lg:grid-cols-2 items-center relative">
              <div className="p-10 lg:p-20">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full font-medium tracking-widest uppercase text-xs mb-6"
                >
                  <Sparkles size={14} />
                  Limited Time Offer
                </motion.span>
                <h2 className="heading-section text-primary-foreground mb-6">
                  GET 20% OFF YOUR FIRST ORDER
                </h2>
                <p className="body-large text-primary-foreground/70 mb-10 leading-relaxed">
                  Sign up for our newsletter and receive an exclusive discount code for your first purchase. Premium streetwear awaits.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="hero" size="xl" asChild className="group">
                    <Link to="/shop">
                      Claim Offer
                      <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-72 lg:h-full min-h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=600&fit=crop"
                  alt="Special offer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent lg:block hidden" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-14"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-accent font-medium tracking-[0.2em] uppercase text-sm mb-3">
                <Star size={16} className="fill-accent" />
                Top Picks
              </span>
              <h2 className="heading-section mt-2">BEST SELLERS</h2>
            </div>
            <Link
              to="/shop?filter=bestseller"
              className="inline-flex items-center text-foreground hover:text-accent transition-colors mt-6 md:mt-0 group font-medium"
            >
              View All Best Sellers
              <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {bestSellers.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
};

export default HomePage;

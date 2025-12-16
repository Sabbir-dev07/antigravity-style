import { motion } from 'framer-motion';
import { Truck, Clock, MapPin, Package, CheckCircle2 } from 'lucide-react';

const shippingZones = [
  {
    zone: 'Inside Dhaka',
    delivery: '1-2 Business Days',
    cost: '৳80',
    freeAbove: '৳2,000',
  },
  {
    zone: 'Outside Dhaka',
    delivery: '3-5 Business Days',
    cost: '৳120',
    freeAbove: '৳2,000',
  },
  {
    zone: 'Remote Areas',
    delivery: '5-7 Business Days',
    cost: '৳150',
    freeAbove: '৳3,000',
  },
];

const features = [
  {
    icon: Truck,
    title: 'Fast & Reliable',
    description: 'We partner with trusted courier services to ensure your order reaches you safely and on time.',
  },
  {
    icon: Package,
    title: 'Secure Packaging',
    description: 'All items are carefully packed to prevent damage during transit, with eco-friendly materials.',
  },
  {
    icon: MapPin,
    title: 'Order Tracking',
    description: 'Receive real-time updates via SMS and email about your order status and delivery timeline.',
  },
  {
    icon: Clock,
    title: 'Express Options',
    description: 'Need it faster? Choose express delivery at checkout for same-day or next-day delivery.',
  },
];

const ShippingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary via-primary to-primary/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-2xl mb-6">
              <Truck size={40} className="text-accent" />
            </div>
            <h1 className="heading-section text-primary-foreground mb-4">SHIPPING INFORMATION</h1>
            <p className="body-large text-primary-foreground/70 max-w-2xl mx-auto">
              We deliver across Bangladesh with care. Learn about our shipping options and delivery times.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shipping Rates Table */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-display text-3xl tracking-wider text-center mb-12">DELIVERY ZONES & RATES</h2>
            
            <div className="overflow-hidden rounded-2xl border border-border/50 bg-secondary/30">
              <div className="grid grid-cols-4 bg-primary text-primary-foreground font-display tracking-wider text-sm">
                <div className="p-5">Zone</div>
                <div className="p-5">Delivery Time</div>
                <div className="p-5">Cost</div>
                <div className="p-5">Free Shipping</div>
              </div>
              {shippingZones.map((zone, index) => (
                <motion.div
                  key={zone.zone}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-4 border-t border-border/30"
                >
                  <div className="p-5 font-medium">{zone.zone}</div>
                  <div className="p-5 text-muted-foreground">{zone.delivery}</div>
                  <div className="p-5 text-accent font-semibold">{zone.cost}</div>
                  <div className="p-5 text-muted-foreground">Orders above {zone.freeAbove}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-secondary/50 border border-border/50 rounded-xl p-8 hover:border-accent/30 transition-colors"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                  <feature.icon size={28} className="text-accent" />
                </div>
                <h3 className="font-display text-xl tracking-wider mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Order Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-10 lg:p-14"
          >
            <h2 className="font-display text-2xl tracking-wider text-primary-foreground mb-8 text-center">
              ORDER PROCESS
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Order Placed', desc: 'Confirmation email sent' },
                { step: '02', title: 'Processing', desc: 'Items packed with care' },
                { step: '03', title: 'Shipped', desc: 'Tracking details sent' },
                { step: '04', title: 'Delivered', desc: 'Enjoy your purchase!' },
              ].map((item, index) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent text-accent-foreground font-display text-2xl rounded-full mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-display text-lg text-primary-foreground mb-2">{item.title}</h4>
                  <p className="text-primary-foreground/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ShippingPage;

import { motion } from 'framer-motion';
import { RotateCcw, CheckCircle2, XCircle, Package, Clock, CreditCard } from 'lucide-react';

const policies = [
  {
    icon: CheckCircle2,
    title: 'Eligible for Return',
    items: [
      'Unworn items with original tags attached',
      'Items in original packaging',
      'Products returned within 7 days of delivery',
      'Items with manufacturing defects',
      'Wrong size or color received',
    ],
  },
  {
    icon: XCircle,
    title: 'Not Eligible for Return',
    items: [
      'Worn, washed, or altered items',
      'Items without original tags',
      'Underwear and intimate apparel',
      'Items marked as "Final Sale"',
      'Returns requested after 7 days',
    ],
  },
];

const steps = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Email us at hello@antigravity.bd or call +880 1700-000000 with your order number and reason for return.',
    icon: Package,
  },
  {
    step: '02',
    title: 'Get Approval',
    description: 'Our team will review your request and send you a return authorization within 24 hours.',
    icon: CheckCircle2,
  },
  {
    step: '03',
    title: 'Ship It Back',
    description: 'Pack the item securely and drop it off at the designated courier point or schedule a pickup.',
    icon: RotateCcw,
  },
  {
    step: '04',
    title: 'Receive Refund',
    description: 'Once inspected, your refund will be processed within 5-7 business days to your original payment method.',
    icon: CreditCard,
  },
];

const ReturnsPage = () => {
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
              <RotateCcw size={40} className="text-accent" />
            </div>
            <h1 className="heading-section text-primary-foreground mb-4">RETURNS & EXCHANGES</h1>
            <p className="body-large text-primary-foreground/70 max-w-2xl mx-auto">
              Not satisfied with your order? We've got you covered with our hassle-free return policy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policy Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          {/* Eligibility Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {policies.map((policy, index) => (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl p-8 border ${
                  index === 0
                    ? 'bg-green-500/5 border-green-500/20'
                    : 'bg-red-500/5 border-red-500/20'
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      index === 0 ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}
                  >
                    <policy.icon
                      size={24}
                      className={index === 0 ? 'text-green-500' : 'text-red-500'}
                    />
                  </div>
                  <h3 className="font-display text-xl tracking-wider">{policy.title}</h3>
                </div>
                <ul className="space-y-3">
                  {policy.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-2 ${
                          index === 0 ? 'bg-green-500' : 'bg-red-500'
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Return Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="font-display text-3xl tracking-wider text-center mb-12">HOW TO RETURN</h2>
            <div className="relative">
              {/* Connection Line */}
              <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative bg-secondary/50 border border-border/50 rounded-xl p-6 text-center"
                  >
                    <div className="w-16 h-16 bg-accent text-accent-foreground font-display text-2xl rounded-full flex items-center justify-center mx-auto mb-5">
                      {step.step}
                    </div>
                    <h4 className="font-display text-lg tracking-wider mb-3">{step.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Refund Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-secondary to-secondary/50 rounded-2xl p-10 border border-border/50"
          >
            <div className="flex items-center gap-4 mb-8">
              <Clock size={32} className="text-accent" />
              <h3 className="font-display text-2xl tracking-wider">REFUND TIMELINE</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-background/50 rounded-xl p-6">
                <div className="text-accent font-display text-3xl mb-2">24h</div>
                <div className="text-sm text-muted-foreground">Return request approval</div>
              </div>
              <div className="bg-background/50 rounded-xl p-6">
                <div className="text-accent font-display text-3xl mb-2">5-7 Days</div>
                <div className="text-sm text-muted-foreground">Refund processing after inspection</div>
              </div>
              <div className="bg-background/50 rounded-xl p-6">
                <div className="text-accent font-display text-3xl mb-2">3-5 Days</div>
                <div className="text-sm text-muted-foreground">Bank transfer to your account</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ReturnsPage;

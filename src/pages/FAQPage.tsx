import { motion } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    category: 'Orders & Payments',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Cash on Delivery (COD), bKash, Nagad, Rocket, and all major credit/debit cards including Visa, Mastercard, and American Express. You can also pay via bank transfer for large orders.',
      },
      {
        q: 'Can I modify or cancel my order?',
        a: 'Orders can be modified or cancelled within 2 hours of placing them. After that, please contact our support team at hello@antigravity.bd and we\'ll do our best to accommodate your request before shipping.',
      },
      {
        q: 'Do you offer EMI options?',
        a: 'Yes, we offer EMI facilities on orders above ৳5,000 through select bank cards. EMI options of 3, 6, and 12 months are available at checkout.',
      },
    ],
  },
  {
    category: 'Shipping & Delivery',
    questions: [
      {
        q: 'How long does delivery take?',
        a: 'Delivery within Dhaka takes 1-2 business days. Outside Dhaka, delivery takes 3-5 business days. Express delivery options are available for an additional fee.',
      },
      {
        q: 'Do you deliver outside Bangladesh?',
        a: 'Currently, we only deliver within Bangladesh. International shipping is coming soon. Sign up for our newsletter to be notified when we launch international delivery.',
      },
      {
        q: 'Is there free shipping?',
        a: 'Yes! We offer free shipping on all orders above ৳2,000. Orders below this amount have a flat delivery charge of ৳80 inside Dhaka and ৳120 outside Dhaka.',
      },
    ],
  },
  {
    category: 'Returns & Exchanges',
    questions: [
      {
        q: 'What is your return policy?',
        a: 'We offer a 7-day return policy for unworn items with original tags attached. Items must be in original condition with packaging. Some sale items may be final sale.',
      },
      {
        q: 'How do I initiate a return?',
        a: 'Contact us at hello@antigravity.bd or call +880 1700-000000 with your order number. Our team will guide you through the return process and arrange pickup.',
      },
      {
        q: 'How long do refunds take?',
        a: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. Bank refunds may take an additional 3-5 business days to reflect in your account.',
      },
    ],
  },
  {
    category: 'Products & Sizing',
    questions: [
      {
        q: 'How do I find my correct size?',
        a: 'Check our Size Guide page for detailed measurements. If you\'re between sizes, we recommend sizing up for a relaxed fit or down for a more fitted look. You can also contact us for personalized recommendations.',
      },
      {
        q: 'Are your products authentic?',
        a: 'Absolutely! All Antigravity products are designed and manufactured in-house in Bangladesh. We guarantee 100% authenticity and quality for every item.',
      },
      {
        q: 'How should I care for my clothes?',
        a: 'Each product comes with specific care instructions on the label. Generally, we recommend cold machine wash, inside out, and air drying to maintain quality and print longevity.',
      },
    ],
  },
];

const FAQPage = () => {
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
              <HelpCircle size={40} className="text-accent" />
            </div>
            <h1 className="heading-section text-primary-foreground mb-4">FREQUENTLY ASKED QUESTIONS</h1>
            <p className="body-large text-primary-foreground/70 max-w-2xl mx-auto">
              Find answers to common questions about orders, shipping, returns, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="font-display text-2xl tracking-wider text-foreground mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                {category.category}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${categoryIndex}-${index}`}
                    className="bg-secondary/50 border border-border/50 rounded-xl px-6 overflow-hidden"
                  >
                    <AccordionTrigger className="text-left font-medium py-5 hover:text-accent transition-colors [&[data-state=open]>svg]:rotate-180">
                      {faq.q}
                      <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300" />
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center bg-gradient-to-br from-secondary to-secondary/50 rounded-2xl p-12 border border-border/50"
          >
            <h3 className="font-display text-2xl tracking-wider mb-4">STILL HAVE QUESTIONS?</h3>
            <p className="text-muted-foreground mb-6">
              Our support team is here to help you 7 days a week.
            </p>
            <a
              href="mailto:hello@antigravity.bd"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-full font-medium hover:bg-accent/90 transition-colors"
            >
              Contact Support
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;

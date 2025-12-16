import { motion } from 'framer-motion';
import { Ruler, Info } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const topsSizes = [
  { size: 'S', chest: '36"', length: '27"', shoulder: '17"' },
  { size: 'M', chest: '38"', length: '28"', shoulder: '18"' },
  { size: 'L', chest: '40"', length: '29"', shoulder: '19"' },
  { size: 'XL', chest: '42"', length: '30"', shoulder: '20"' },
  { size: 'XXL', chest: '44"', length: '31"', shoulder: '21"' },
];

const bottomsSizes = [
  { size: '28', waist: '28"', hip: '36"', inseam: '30"' },
  { size: '30', waist: '30"', hip: '38"', inseam: '30"' },
  { size: '32', waist: '32"', hip: '40"', inseam: '31"' },
  { size: '34', waist: '34"', hip: '42"', inseam: '31"' },
  { size: '36', waist: '36"', hip: '44"', inseam: '32"' },
];

const SizeGuidePage = () => {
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
              <Ruler size={40} className="text-accent" />
            </div>
            <h1 className="heading-section text-primary-foreground mb-4">SIZE GUIDE</h1>
            <p className="body-large text-primary-foreground/70 max-w-2xl mx-auto">
              Find your perfect fit with our detailed size charts and measuring tips.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Size Charts */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          {/* How to Measure */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-8 flex gap-6 items-start">
              <Info size={28} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display text-xl tracking-wider mb-3">HOW TO MEASURE</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For the best fit, take measurements over lightweight clothing. Keep the measuring tape comfortably loose, not tight against the body.
                </p>
                <ul className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <strong>Chest:</strong> Measure around the fullest part
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <strong>Waist:</strong> Measure at your natural waistline
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <strong>Hip:</strong> Measure around the fullest part
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <strong>Inseam:</strong> Measure from crotch to ankle
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Size Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Tabs defaultValue="tops" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 bg-secondary/50 p-1 rounded-full">
                <TabsTrigger
                  value="tops"
                  className="rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground font-display tracking-wider"
                >
                  TOPS & HOODIES
                </TabsTrigger>
                <TabsTrigger
                  value="bottoms"
                  className="rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground font-display tracking-wider"
                >
                  PANTS
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tops">
                <div className="overflow-hidden rounded-2xl border border-border/50 bg-secondary/30">
                  <div className="grid grid-cols-4 bg-primary text-primary-foreground font-display tracking-wider text-sm">
                    <div className="p-5 text-center">Size</div>
                    <div className="p-5 text-center">Chest</div>
                    <div className="p-5 text-center">Length</div>
                    <div className="p-5 text-center">Shoulder</div>
                  </div>
                  {topsSizes.map((size, index) => (
                    <motion.div
                      key={size.size}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="grid grid-cols-4 border-t border-border/30 text-center"
                    >
                      <div className="p-5 font-display text-lg text-accent">{size.size}</div>
                      <div className="p-5 text-muted-foreground">{size.chest}</div>
                      <div className="p-5 text-muted-foreground">{size.length}</div>
                      <div className="p-5 text-muted-foreground">{size.shoulder}</div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="bottoms">
                <div className="overflow-hidden rounded-2xl border border-border/50 bg-secondary/30">
                  <div className="grid grid-cols-4 bg-primary text-primary-foreground font-display tracking-wider text-sm">
                    <div className="p-5 text-center">Size</div>
                    <div className="p-5 text-center">Waist</div>
                    <div className="p-5 text-center">Hip</div>
                    <div className="p-5 text-center">Inseam</div>
                  </div>
                  {bottomsSizes.map((size, index) => (
                    <motion.div
                      key={size.size}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="grid grid-cols-4 border-t border-border/30 text-center"
                    >
                      <div className="p-5 font-display text-lg text-accent">{size.size}</div>
                      <div className="p-5 text-muted-foreground">{size.waist}</div>
                      <div className="p-5 text-muted-foreground">{size.hip}</div>
                      <div className="p-5 text-muted-foreground">{size.inseam}</div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* Fit Guide */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Relaxed Fit',
                desc: 'For a looser, more comfortable fit, size up. Great for layering.',
              },
              {
                title: 'Regular Fit',
                desc: 'True to size for a standard fit that works for most body types.',
              },
              {
                title: 'Slim Fit',
                desc: 'For a more fitted look, consider sizing down or choose slim-fit styles.',
              },
            ].map((fit, index) => (
              <div
                key={fit.title}
                className="bg-secondary/50 border border-border/50 rounded-xl p-6 text-center hover:border-accent/30 transition-colors"
              >
                <h4 className="font-display text-lg tracking-wider mb-3">{fit.title}</h4>
                <p className="text-muted-foreground text-sm">{fit.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Need Help CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-12"
          >
            <h3 className="font-display text-2xl tracking-wider text-primary-foreground mb-4">STILL UNSURE ABOUT YOUR SIZE?</h3>
            <p className="text-primary-foreground/70 mb-6">
              Our team is happy to help you find the perfect fit. Send us a message with your measurements.
            </p>
            <a
              href="mailto:hello@antigravity.bd"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-full font-medium hover:bg-accent/90 transition-colors"
            >
              Get Personalized Help
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SizeGuidePage;

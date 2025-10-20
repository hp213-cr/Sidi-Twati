import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Phone, Mail, CreditCard, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000),
});

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { toast } = useToast();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    { icon: Phone, label: t('phone'), value: '+213 555 123 456' },
    { icon: Mail, label: t('email'), value: 'info@siditouati.dz' },
    { icon: CreditCard, label: t('ccp'), value: '1234567890 - CCP' },
  ];

  const branches = [
    { icon: MapPin, name: t('branch1') },
    { icon: MapPin, name: t('branch2') },
    { icon: MapPin, name: t('branch3') },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = contactSchema.parse(formData);
      setIsSubmitting(true);
      
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      toast({
        title: t('messageSent'),
        description: isRtl ? 'شكراً لتواصلك معنا' : 'Merci de nous contacter',
      });
      
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: isRtl ? 'خطأ في النموذج' : 'Erreur de formulaire',
          description: error.errors[0].message,
          variant: 'destructive',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={`text-center mb-16 ${isRtl ? 'font-arabic' : ''}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('contactTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground">
            {t('contactDescription')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="border-2 border-border hover:border-primary transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center shadow-gold flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className={isRtl ? 'text-right' : ''}>
                          <p className={`text-sm text-muted-foreground mb-1 ${isRtl ? 'font-arabic' : ''}`}>
                            {info.label}
                          </p>
                          <p className="font-semibold text-foreground">{info.value}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Branches */}
            <div>
              <h3 className={`text-xl font-bold text-primary mb-4 ${isRtl ? 'font-arabic' : ''}`}>
                {t('branches')}
              </h3>
              <div className="space-y-3">
                {branches.map((branch, index) => {
                  const Icon = branch.icon;
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-accent" />
                      <span className={`text-foreground ${isRtl ? 'font-arabic' : ''}`}>
                        {branch.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border-2 border-border shadow-elegant">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isRtl ? 'font-arabic text-right' : ''}`}>
                      {t('name')}
                    </label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={isRtl ? 'text-right font-arabic' : ''}
                      required
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isRtl ? 'font-arabic text-right' : ''}`}>
                      {t('yourEmail')}
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={isRtl ? 'text-right' : ''}
                      required
                    />
                  </div>

                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isRtl ? 'font-arabic text-right' : ''}`}>
                      {t('message')}
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`min-h-[150px] ${isRtl ? 'text-right font-arabic' : ''}`}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-primary hover:shadow-gold transition-all duration-300"
                    disabled={isSubmitting}
                  >
                    <span className={isRtl ? 'font-arabic' : ''}>
                      {isSubmitting ? '...' : t('send')}
                    </span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

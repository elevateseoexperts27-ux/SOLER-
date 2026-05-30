import { motion } from 'motion/react';
import { Star, Shield, Award, Users } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    {
      id: 'google',
      icon: <Star className="text-brand-gold fill-brand-gold" size={18} />,
      title: "4.8 ★ ON GOOGLE",
      desc: "71 Verified Reviews"
    },
    {
      id: 'clients',
      icon: <Users className="text-brand-gold" size={18} />,
      title: "71+ HAPPY CLIENTS",
      desc: "Bahria Town & Islamabad"
    },
    {
      id: 'rank',
      icon: <Award className="text-brand-gold" size={18} />,
      title: "BAHRIA TOWN’S #1",
      desc: "Most Experienced Installer"
    },
    {
      id: 'warranty',
      icon: <Shield className="text-brand-gold" size={18} />,
      title: "25-YEAR WARRANTY",
      desc: "Premium Grade-One Panels"
    }
  ];

  return (
    <div className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-brand-gray-light/95 via-brand-gray-dark/95 to-brand-gray-light/95 backdrop-blur-md rounded-2xl border border-brand-gold/20 shadow-2xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 md:divide-x md:divide-brand-gray-muted/40 divide-dashed">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center justify-center text-center px-4 ${
                idx > 0 ? 'lg:pl-6' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/15 flex items-center justify-center mb-3 text-brand-gold shadow-md">
                {stat.icon}
              </div>
              <h3 className="font-sans font-extrabold text-sm sm:text-base tracking-wider text-white">
                {stat.title}
              </h3>
              <p className="text-xs font-serif text-brand-gold-light/60 mt-1">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

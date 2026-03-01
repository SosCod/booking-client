'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent } from '@/src/components/ui/card';
import { Calendar, Percent, Clock } from 'lucide-react';

const specialOffers = [
  {
    id: 1,
    title: 'Early Bird Special',
    description: 'Book 30 days in advance and save big on your dream vacation',
    discount: 25,
    validFrom: '2024-01-01',
    validTo: '2024-03-31',
    image:
      'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Weekend Getaway',
    description: 'Perfect for couples looking for a romantic escape',
    discount: 20,
    validFrom: '2024-01-15',
    validTo: '2024-06-30',
    image:
      'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Family Adventure Package',
    description: 'Includes activities for the whole family plus free breakfast',
    discount: 30,
    validFrom: '2024-02-01',
    validTo: '2024-08-31',
    image:
      'https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const SpecialOffers = () => {
  return (
    <section id="especialoffers" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Special Offers
          </h2>
          <p className="text-xl text-gray-900 max-w-3xl mx-auto">
            Dont miss out on these exclusive deals and limited-time offers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialOffers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-0">
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image
                      src={offer.image}
                      alt={offer.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-lg px-3 py-1">
                      <Percent className="w-4 h-4 mr-1" />
                      {offer.discount}% OFF
                    </Badge>
                  </div>

                  {/* Urgent Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge
                      variant="destructive"
                      className="bg-red-500 text-white"
                    >
                      <Clock className="w-4 h-4 mr-1" />
                      Limited Time
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Valid until {new Date(offer.validTo).toLocaleDateString()}
                    </span>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105">
                    Claim Offer
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;

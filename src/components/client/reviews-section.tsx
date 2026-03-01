'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/src/components/ui/card';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Maria González',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    comment:
      'An absolutely amazing experience! The hotel exceeded all our expectations. The staff was incredibly friendly and the room was spotless.',
    date: '2024-01-15',
    location: 'Madrid, Spain',
  },
  {
    id: 2,
    name: 'James Wilson',
    avatar:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    comment:
      'Perfect location with stunning views. The breakfast was incredible and the service was top-notch. Will definitely return!',
    date: '2024-01-10',
    location: 'London, UK',
  },
  {
    id: 3,
    name: 'Sarah Chen',
    avatar:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 4,
    comment:
      'Great value for money. The rooms were comfortable and clean. The only minor issue was the wifi speed, but overall a wonderful stay.',
    date: '2024-01-08',
    location: 'Tokyo, Japan',
  },
  {
    id: 4,
    name: 'David Rodriguez',
    avatar:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    comment:
      "The best hotel experience I've ever had. From check-in to check-out, everything was perfect. Highly recommended!",
    date: '2024-01-05',
    location: 'Barcelona, Spain',
  },
];

const ReviewsSection = () => {
  return (
    <section id="review" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from real travelers who have stayed with us
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 h-full">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-pink-500 mb-4" />

                  {/* Review Text */}
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    {review.comment}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">
                      {review.rating}.0
                    </span>
                  </div>

                  {/* Reviewer Info */}
                  <div className="flex items-center">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {review.name}
                      </h4>
                      <p className="text-sm text-gray-600">{review.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-8 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900 ml-3">4.8</span>
            </div>
            <p className="text-gray-600">Based on 1,234 verified reviews</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;

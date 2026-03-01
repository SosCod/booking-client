'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Calendar } from '@/src/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/src/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';
import { MapPin, Calendar as CalendarIcon, Users, Search } from 'lucide-react';
import { format } from 'date-fns';

const searchSchema = z.object({
  location: z.string().min(1, 'Location is required'),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  guests: z.number().min(1).max(10),
  rooms: z.number().min(1).max(5).optional(),
});

type SearchFormData = z.infer<typeof searchSchema>;

const SearchForm = ({
  onSearch,
}: {
  onSearch: (filters: { location: string; guests: number }) => void;
}) => {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      guests: 1,
      rooms: 1,
    },
  });

  const onSubmit = (data: SearchFormData) => {
    onSearch({
      location: data.location,
      guests: data.guests,
    });

    // Scroll smoothly to hotels section
    document.getElementById('hotels')?.scrollIntoView({ behavior: 'smooth' });
  };

  const onError = (errors: any) => {
    console.error('Form errors:', errors);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
      >
        {/* Location */}
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-pink-500" />
            Location
          </Label>
          <Input
            {...register('location')}
            placeholder="Where are you going"
            className="border-gray-200 focus:border-pink-500 focus:ring-pink-200"
          />
          {errors.location && (
            <p className="text-sm text-red-500">{errors.location.message}</p>
          )}
        </div>
        {/* Start Date */}
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-pink-500" />
            Start Date
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal border-gray-200 hover:border-pink-500"
              >
                {startDate ? format(startDate, 'dd/MM/yyyy') : 'dd/mm/aaaa'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={(date) => {
                  setStartDate(date);
                  if (date) setValue('startDate', date);
                }}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        {/* End Date */}
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-pink-500" />
            End Date
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal border-gray-200 hover:border-pink-500"
              >
                {endDate ? format(endDate, 'dd/MM/yyyy') : 'dd/mm/aaaa'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={(date) => {
                  setEndDate(date);
                  if (date) setValue('endDate', date);
                }}
                disabled={(date) => date < (startDate || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        {/* Guests */}
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium flex items-center gap-2">
            <Users className="w-4 h-4 text-pink-500" />
            Guest
          </Label>
          <Select
            onValueChange={(value) => setValue('guests', parseInt(value))}
          >
            <SelectTrigger className="border-gray-200 focus:border-pink-500">
              <SelectValue placeholder="1 Guest 1 Room" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} Guest{num > 1 ? 's' : ''} 1 Room
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {/* Search Button */}
        <div className="flex items-end">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <Search className="w-5 h-5 mr-2" />
            Search
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default SearchForm;

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  start_date: string;
  end_date: string;
  location: string;
  registration_url: string;
  tags: string[];
}

export function UpcomingEvents() {
  const [events, setEvents] = useState<Event[]>([]);

  // Demo events - in a real app, this would fetch from your API
  useEffect(() => {
    const demoEvents: Event[] = [
      {
        id: '1',
        title: 'Nerluma Stage Expo 2026',
        slug: 'nerluma-stage-expo-2026',
        description: 'Premier showcase of sound, lighting, and event technology with live demonstrations and networking opportunities.',
        start_date: '2026-01-20T09:00:00Z',
        end_date: '2026-01-22T18:00:00Z',
        location: 'Hyderabad Convention Center',
        registration_url: 'https://example.com/register',
        tags: ['exhibition', 'networking', 'demo']
      },
      {
        id: '2',
        title: 'Advanced Lighting Workshop',
        slug: 'advanced-lighting-workshop',
        description: 'Hands-on workshop covering DMX programming, LED technology, and modern lighting control systems.',
        start_date: '2025-02-15T10:00:00Z',
        end_date: '2025-02-15T16:00:00Z',
        location: 'Mumbai Audio Institute',
        registration_url: 'https://example.com/register',
        tags: ['workshop', 'training', 'lighting']
      },
      {
        id: '3',
        title: 'Pro Sound India Conference',
        slug: 'pro-sound-india-conference',
        description: 'Annual conference bringing together audio professionals, system integrators, and industry experts.',
        start_date: '2025-03-10T09:00:00Z',
        end_date: '2025-03-12T17:00:00Z',
        location: 'Delhi Convention Center',
        registration_url: 'https://example.com/register',
        tags: ['conference', 'audio', 'networking']
      }
    ];
    
    setEvents(demoEvents);
  }, []);

  const getEventStatus = (startDate: string) => {
    const now = new Date();
    const eventDate = new Date(startDate);
    const diffTime = eventDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Past';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays <= 7) return `In ${diffDays} days`;
    return formatDate(startDate);
  };

  return (
    <section className="py-16 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Upcoming Events
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Don't miss these important industry events and workshops
            </p>
          </div>
          <Link href="/events">
            <Button variant="outline">
              View All Events
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full group cursor-pointer">
                <Link href={`/events/${event.slug}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex flex-wrap gap-2">
                        {event.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-sm text-accent-600 font-medium">
                          <Clock className="w-4 h-4 mr-1" />
                          {getEventStatus(event.start_date)}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary-600 transition-colors">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
                        <Calendar className="w-4 h-4 mr-2 text-primary-500" />
                        {formatDate(event.start_date)} - {formatDate(event.end_date)}
                      </div>
                      
                      <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
                        <MapPin className="w-4 h-4 mr-2 text-primary-500" />
                        {event.location}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <Button variant="primary" size="sm">
                        Learn More
                      </Button>
                      <a
                        href={event.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-600 hover:text-accent-700 text-sm font-medium flex items-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Register
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
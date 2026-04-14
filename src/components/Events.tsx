import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

type Event = Database['public']['Tables']['events']['Row'];

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .gte('event_date', new Date().toISOString())
        .order('event_date', { ascending: true });

      if (error) {
        console.error('Error fetching events:', error);
      } else {
        setEvents(data || []);
      }
      setLoading(false);
    }

    fetchEvents();
  }, []);

  if (loading) {
    return null;
  }

  if (events.length === 0) {
    return null;
  }

  return (
    <section className="bg-black text-white py-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light tracking-wider uppercase mb-6">
            Upcoming Events
          </h2>
          <div className="w-16 h-px bg-red-600 mx-auto"></div>
        </div>

        <div className="space-y-12">
          {events.map((event) => {
            const eventDate = new Date(event.event_date);
            return (
              <div
                key={event.id}
                className="border border-gray-800 hover:border-red-600 transition-colors duration-500 p-8 md:p-12"
              >
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-400">
                      <Calendar size={20} />
                      <span className="font-light tracking-wide">
                        {eventDate.toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-400">
                      <MapPin size={20} />
                      <span className="font-light tracking-wide">{event.location}</span>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-6">
                    <h3 className="text-3xl font-light tracking-wide uppercase">
                      {event.title}
                    </h3>
                    <p className="text-gray-400 font-light leading-relaxed text-lg">
                      {event.description}
                    </p>

                    {event.ticket_link && (
                      <a
                        href={event.ticket_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-red-600 hover:text-red-400 transition-colors"
                      >
                        Get Tickets
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

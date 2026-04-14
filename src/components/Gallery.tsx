import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import { Mail } from 'lucide-react';

type Artwork = Database['public']['Tables']['artworks']['Row'];

export default function Gallery() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtworks() {
      const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching artworks:', error);
      } else {
        setArtworks(data || []);
      }
      setLoading(false);
    }

    fetchArtworks();
  }, []);

  if (loading) {
    return (
      <section className="bg-white py-32">
        <div className="container mx-auto px-6 text-center">
          <p className="text-2xl font-light text-gray-400">Loading collection...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-light tracking-wider uppercase mb-6">
            Selected Works
          </h2>
          <div className="w-16 h-px bg-red-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {artworks.map((artwork) => (
            <div key={artwork.id} className="group">
              <div className="relative overflow-hidden bg-gray-100 aspect-square mb-6">
                <img
                  src={artwork.image_url}
                  alt={artwork.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-500"></div>
              </div>

              <h3 className="text-2xl font-light tracking-wide uppercase mb-2">
                {artwork.title}
              </h3>

              <p className="text-gray-600 font-light leading-relaxed mb-4">
                {artwork.description}
              </p>

              <div className="flex items-center justify-between">
                {artwork.status === 'available' && artwork.price ? (
                  <p className="text-lg font-light">
                    ${artwork.price.toLocaleString()}
                  </p>
                ) : artwork.status === 'sold' ? (
                  <p className="text-red-600 uppercase text-sm tracking-wider">Sold</p>
                ) : (
                  <p className="text-gray-400 uppercase text-sm tracking-wider">NFS</p>
                )}

                {artwork.status === 'available' && (
                  <a
                    href={`mailto:contact@derekdupreeart.com?subject=Inquiry about ${artwork.title}`}
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-red-600 transition-colors"
                  >
                    <Mail size={16} />
                    Inquire
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

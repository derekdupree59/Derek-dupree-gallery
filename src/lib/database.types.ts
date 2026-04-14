export interface Database {
  public: {
    Tables: {
      artworks: {
        Row: {
          id: string;
          title: string;
          description: string;
          image_url: string;
          price: number | null;
          status: 'available' | 'sold' | 'not_for_sale';
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['artworks']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['artworks']['Insert']>;
      };
      events: {
        Row: {
          id: string;
          title: string;
          description: string;
          event_date: string;
          location: string;
          image_url: string | null;
          ticket_link: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['events']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['events']['Insert']>;
      };
    };
  };
}

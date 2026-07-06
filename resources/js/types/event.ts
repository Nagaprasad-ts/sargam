export interface Category { id: number; name: string; }

export interface Event {
    id: number; name: string; slug: string;
    category_id: number; category: Category;
    type: 'individual' | 'group' | 'duo';
    venue: string; event_start_date: string; start_time: string;
    price: string; first_price: string;
    banner_image_events_page: string | null;
}

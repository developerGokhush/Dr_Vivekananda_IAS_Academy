import data from './galleryData.json';

export interface GalleryItem {
    id: string;
    image: string;
    desc: string;
    tag: 'Toppers' | 'Podcasts' | 'Seminars' | 'Public Events' | 'All' | 'Testimonials' | 'Accolades';
    videoUrl?: string;
}

// Edited through the gallery dashboard; keep the data in galleryData.json.
export const galleryData = data as GalleryItem[];

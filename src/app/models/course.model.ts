export interface Course {
    id: number;
    title: string;
    description: string;
    rating: number;
    reviewsCount: number;
    duration: string;
    lecturesCount: number;
    price: number;
    oldPrice?: number;
    instructor: {
        name: string;
        avatar: string;
    };
    category: 'design' | 'development' | 'programming' | 'business';
    icon: string; // FontAwesome icon class
    isFavorite: boolean;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    thumbnailUrl?: string; // If using image instead of gradient/icon
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    category: string;
    thumbnail: string;
    excerpt: string;
    content: string; // HTML or markdown
    author: {
        id: string;
        name: string;
        avatar: string;
        role?: string;
    };
    publishedDate: Date;
    readTime: number; // minutes
    tags: string[];
    viewCount?: number;
    featured?: boolean;
}

export interface BlogFilters {
    category?: string;
    search?: string;
    sort?: 'latest' | 'popular' | 'trending';
}

export interface Event {
    id: string;
    title: string;
    description: string;
    type: 'Webinar' | 'Workshop' | 'Conference' | 'Networking';
    category: string;
    thumbnail: string;
    startDate: Date;
    endDate: Date;
    duration: number; // minutes
    location: string; // "Online - Zoom" or physical address
    platform?: string; // Zoom, Teams, etc.
    spotsTotal: number;
    spotsAvailable: number;
    speakers: {
        name: string;
        title: string;
        avatar: string;
    }[];
    registrationDeadline?: Date;
    price?: number; // 0 for free
    tags: string[];
}

export interface EventRegistration {
    eventId: string;
    userId: string;
    registeredDate: Date;
    status: 'confirmed' | 'waitlist' | 'cancelled';
    notes?: string;
}

export interface EventFilters {
    type?: string;
    category?: string;
    dateRange?: string;
}

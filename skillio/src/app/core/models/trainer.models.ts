export interface TrainerStats {
    activeCourses: number;
    coursesGrowth: number;
    totalStudents: number;
    newStudents: number;
    avgRating: number;
    certificatesIssued: number;
    certificatesThisMonth: number;
}

export interface TrainerCourse {
    id: string;
    title: string;
    category: string;
    thumbnail: string;
    enrolledCount: number;
    avgProgress: number;
    lastUpdated: Date;
    status: 'Active' | 'Draft' | 'Archived';
    rating?: number;
}

export interface StudentActivity {
    id: string;
    student: {
        name: string;
        avatar: string;
    };
    action: 'enrolled' | 'completed_chapter' | 'earned_certificate' | 'left_review';
    courseName: string;
    timestamp: Date;
    details?: string;
}

export interface TrainerStudent {
    id: string;
    name: string;
    email: string;
    avatar: string;
    enrollmentDate: Date;
    enrolledCourses: string[]; // IDs
    progress: number; // average progress
    lastActivity: Date;
}

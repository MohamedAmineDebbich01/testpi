import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { BlogService } from '../../../../core/services/blog.service';
import { BlogPost, BlogFilters } from '../../../../core/models/content.models';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressBarModule
  ],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent implements OnInit {
  private blogService = inject(BlogService);

  posts: BlogPost[] = [];
  featuredPost?: BlogPost;
  isLoading = false;

  categories = ['All Categories', 'Technical Skills', 'Career Development', 'Industry Insights', 'Learning Tips'];

  filters: BlogFilters = {
    category: 'All Categories',
    search: '',
    sort: 'latest'
  };

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.isLoading = true;
    this.blogService.getBlogPosts(this.filters).subscribe(posts => {
      this.posts = posts;
      this.featuredPost = posts.find(p => p.featured) || posts[0];
      this.isLoading = false;
    });
  }

  onFilterChange(): void {
    this.loadPosts();
  }
}


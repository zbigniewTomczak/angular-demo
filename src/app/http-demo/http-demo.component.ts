import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Component({
  selector: 'app-http-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './http-demo.component.html',
  styleUrl: './http-demo.component.scss'
})
export class HttpDemoComponent {
  private http = inject(HttpClient);
  
  loading = signal(false);
  posts = signal<Post[]>([]);
  error = signal<string | null>(null);

  fetchPosts() {
    this.loading.set(true);
    this.error.set(null);
    
    this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .subscribe({
        next: (data) => {
          this.posts.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Nie udało się pobrać postów: ' + err.message);
          this.loading.set(false);
        }
      });
  }

  createPost() {
    this.loading.set(true);
    this.error.set(null);
    
    const newPost = {
      title: 'Nowy post',
      body: 'To jest nowy post utworzony przez HTTP POST',
      userId: 1
    };
    
    this.http.post<Post>('https://jsonplaceholder.typicode.com/posts', newPost)
      .subscribe({
        next: (data) => {
          this.posts.update(posts => [data, ...posts]);
          this.loading.set(false);
          alert('Post utworzony pomyślnie!');
        },
        error: (err) => {
          this.error.set('Nie udało się utworzyć posta: ' + err.message);
          this.loading.set(false);
        }
      });
  }
}


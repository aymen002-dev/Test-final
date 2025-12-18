import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Comment } from '../models/comment';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  apiUrl = '/api/comments/';

  constructor(private http: HttpClient) { }

  getComments(): Observable<Comment[]> {
    return this.http.get<Comment[]>(this.apiUrl);
  }

  getCommentById(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + id);
  }

  getCommentsBySuggestion(suggestionId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(this.apiUrl + 'suggestion/' + suggestionId);
  }

  createComment(comment: Comment): Observable<Comment> {
    return this.http.post<Comment>(this.apiUrl, comment);
  }

  updateComment(id: number, comment: Comment): Observable<Comment> {
    return this.http.put<Comment>(this.apiUrl + id, comment);
  }

  deleteComment(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + id);
  }
}

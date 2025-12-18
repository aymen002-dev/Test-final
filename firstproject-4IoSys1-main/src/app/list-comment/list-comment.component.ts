import { Component } from '@angular/core';
import { CommentService } from '../services/comment.service';
import { Comment } from '../models/comment';

@Component({
  selector: 'app-list-comment',
  templateUrl: './list-comment.component.html',
  styleUrl: './list-comment.component.css'
})
export class ListCommentComponent {
  comments!: Comment[];

  constructor(private commentService: CommentService) { }

  ngOnInit(): void {
    this.commentService.getComments().subscribe(comments => {
      console.log(comments);

      this.comments = comments as Comment[];
      console.log(this.comments);
    });
  }

  deleteComment(id: number){
    this.commentService.deleteComment(id).subscribe(() => {
      console.log(`Comment with id ${id} deleted successfully.`);
      this.comments = this.comments.filter(comment => comment.id !== id);
    });
  }

}

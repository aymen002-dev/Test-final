import { Component } from '@angular/core';
import { Comment } from '../models/comment';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CommentService } from '../services/comment.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-comment',
  templateUrl: './update-comment.component.html',
  styleUrl: './update-comment.component.css'
})
export class UpdateCommentComponent {
statusList: string[] = [
  'visible',
  'hidden'
  ];

  comment!: Comment;
  id!: number;
  commentForm!: FormGroup;

  constructor(private activatedRoute: ActivatedRoute, private router: Router, private commentService: CommentService) {}
  ngOnInit() {
    this.id = this.activatedRoute.snapshot.params['id'];
      this.commentService.getCommentById(this.id).subscribe(data => {
        this.comment = data.comment;
        console.log(this.comment);
        this.commentForm = new FormGroup({
        suggestion_id: new FormControl(this.comment.suggestion_id, [Validators.required, Validators.min(1)]),
        author: new FormControl(this.comment.author),
        content: new FormControl(this.comment.content, [Validators.required, Validators.minLength(5)]),
        status: new FormControl(this.comment.status, Validators.required)
      });
    });

  }

  get content() {
    return this.commentForm.get('content');
  }

  get suggestion_id() {
    return this.commentForm.get('suggestion_id');
  }

  updateComment(){
    console.log("Comment Updated:", this.commentForm.value);
    this.commentService.updateComment(this.id, this.commentForm.value).subscribe(
      (data: Comment) => {
        console.log("Comment updated successfully:", data);
        this.router.navigate(['/comment/list']);
      }
    );
  }
}

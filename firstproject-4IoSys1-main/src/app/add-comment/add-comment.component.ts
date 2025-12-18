import { Component } from '@angular/core';
import { Comment } from '../models/comment';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CommentService } from '../services/comment.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-comment',
  templateUrl: './add-comment.component.html',
  styleUrl: './add-comment.component.css'
})
export class AddCommentComponent {
statusList: string[] = [
  'visible',
  'hidden'
  ];

  comment: Comment = {
    id: 0,
    suggestion_id: 0,
    author: '',
    content: '',
    status: 'visible'
  };


  commentForm!: FormGroup;

  constructor(private router: Router, private commentService: CommentService) {}
  ngOnInit() {
    this.commentForm = new FormGroup({
      suggestion_id: new FormControl(this.comment.suggestion_id, [Validators.required, Validators.min(1)]),
      author: new FormControl(this.comment.author),
      content: new FormControl(this.comment.content, [Validators.required, Validators.minLength(5)]),
      status: new FormControl(this.comment.status, Validators.required)
    });
  }

  get content() {
    return this.commentForm.get('content');
  }

  get suggestion_id() {
    return this.commentForm.get('suggestion_id');
  }

  addComment(){
    console.log("Comment Added:", this.commentForm.value);
    this.commentService.createComment(this.commentForm.value).subscribe(
      (data: Comment) => {
        console.log("Comment created successfully:", data);
        this.router.navigate(['/comment/list']);
      }
    );
  }

}

import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-tag',
  templateUrl: './update-tag.component.html',
  styleUrl: './update-tag.component.css'
})
export class UpdateTagComponent {
statusList: string[] = [
  'active',
  'inactive'
  ];

  tag!: Tag;
  id!: number;
  tagForm!: FormGroup;

  constructor(private activatedRoute: ActivatedRoute, private router: Router, private tagService: TagService) {}
  ngOnInit() {
    this.id = this.activatedRoute.snapshot.params['id'];
      this.tagService.getTagById(this.id).subscribe(data => {
        this.tag = data.tag;
        console.log(this.tag);
        this.tagForm = new FormGroup({
        name: new FormControl(this.tag.name, [Validators.required, Validators.minLength(2)]),
        description: new FormControl(this.tag.description),
        color: new FormControl(this.tag.color),
        status: new FormControl(this.tag.status, Validators.required)
      });
    });

  }

  get name() {
    return this.tagForm.get('name');
  }

  updateTag(){
    console.log("Tag Updated:", this.tagForm.value);
    this.tagService.updateTag(this.id, this.tagForm.value).subscribe(
      (data: Tag) => {
        console.log("Tag updated successfully:", data);
        this.router.navigate(['/tag/list']);
      }
    );
  }
}

import { Component } from '@angular/core';
import { Tag } from '../models/tag';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TagService } from '../services/tag.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-tag',
  templateUrl: './add-tag.component.html',
  styleUrl: './add-tag.component.css'
})
export class AddTagComponent {
statusList: string[] = [
  'active',
  'inactive'
  ];

  tag: Tag = {
    id: 0,
    name: '',
    description: '',
    color: '',
    status: 'active'
  };


  tagForm!: FormGroup;

  constructor(private router: Router, private tagService: TagService) {}
  ngOnInit() {
    this.tagForm = new FormGroup({
      name: new FormControl(this.tag.name, [Validators.required, Validators.minLength(2)]),
      description: new FormControl(this.tag.description),
      color: new FormControl(this.tag.color),
      status: new FormControl(this.tag.status, Validators.required)
    });
  }

  get name() {
    return this.tagForm.get('name');
  }

  addTag(){
    console.log("Tag Added:", this.tagForm.value);
    this.tagService.createTag(this.tagForm.value).subscribe(
      (data: Tag) => {
        console.log("Tag created successfully:", data);
        this.router.navigate(['/tag/list']);
      }
    );
  }

}

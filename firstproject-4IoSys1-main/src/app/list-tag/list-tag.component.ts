import { Component } from '@angular/core';
import { TagService } from '../services/tag.service';
import { Tag } from '../models/tag';

@Component({
  selector: 'app-list-tag',
  templateUrl: './list-tag.component.html',
  styleUrl: './list-tag.component.css'
})
export class ListTagComponent {
  tags!: Tag[];

  constructor(private tagService: TagService) { }

  ngOnInit(): void {
    this.tagService.getTags().subscribe(tags => {
      console.log(tags);

      this.tags = tags as Tag[];
      console.log(this.tags);
    });
  }

  deleteTag(id: number){
    this.tagService.deleteTag(id).subscribe(() => {
      console.log(`Tag with id ${id} deleted successfully.`);
      this.tags = this.tags.filter(tag => tag.id !== id);
    });
  }

}

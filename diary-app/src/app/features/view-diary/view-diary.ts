import { Component , OnInit} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DiaryService } from '../../services/diarylist.services';
import { Diary } from '../../models/diary.model';

@Component({
  selector: 'app-view-diary',
  imports: [RouterLink],
  templateUrl: './view-diary.html',
  styleUrl: './view-diary.css',
})
export class ViewDiary 
{
    
    isDelTrue=false
    diaryId!: string;
    constructor(private route: ActivatedRoute,public diary: DiaryService) {}
    diaryDetails!:Diary
    ngOnInit() {
      this.route.paramMap.subscribe(params => {
      this.diaryId = params.get('id')!;
    });
      this.diaryDetails=this.diary.getDiary(this.diaryId)
      
  }

  handleDelete(id:number,flag?:string){

  }
   
   
}

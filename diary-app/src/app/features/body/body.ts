import { Component,OnInit,DoCheck,OnChanges } from '@angular/core';
import { DiaryService } from '../../services/diarylist.services';
import { RouterLink } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { Diary } from '../../models/diary.model';
@Component({
  selector: 'app-body',
  imports: 
  [
    RouterLink,
    FormsModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './body.html',
  styleUrl: './body.css',
  
})
export class Body {
  isSort=true
  isDiary:boolean=false
  constructor (public diarys: DiaryService){}
  date=""
  diaries:Diary[]=[]
  isFilter=false
  ngDoCheck() {
    if(this.diarys.DIARIES.length<=0){
    this.isDiary=true
    console.log(this.diarys.DIARIES.length);
    }

    else{
        console.log(this.diarys.DIARIES.length);
      this.isDiary=false
    }
    
    }
  ngOnInit(){
    this.diaries=this.diarys.DIARIES
  }
  handleDateFilter(){
    this.isFilter=!this.isFilter
    console.log(this.isFilter);
    
    if(this.isFilter){
      this.diarys.DIARIES=this.diarys.DIARIES.filter(
        (diary)=>diary.date==this.date
      )
    }
    else{
      this.diarys.DIARIES=this.diaries
    }
// console.log(typeof this.date,typeof this.diarys.DIARIES[0].date);

    }



}

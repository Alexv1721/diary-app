import { Component,OnInit } from '@angular/core';
import { DiaryService } from '../../services/diarylist.services';
import { Diary } from '../../models/diary.model';
import { NgClass, NgStyle } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [NgStyle],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public diary:DiaryService){}
  isSearchvalue=""
  diaries:Diary[]=[]
  backGroundImage="assets/images/climate/autumn-img-.jpg"

  ngOnInit() {
    this.diaries = this.diary.DIARIES;
    let date=new Date()

    if(date.getMonth()>=3 && date.getMonth()<=6){
        this.backGroundImage="assets/images/climate/spring-img-.jpg"
    }
    else if(date.getMonth()>=6 && date.getMonth()<8){
        this.backGroundImage="assets/images/climate/summer-img-.jpg"
    }
    else if(date.getMonth()>=9 && date.getMonth()<11){
        this.backGroundImage="assets/images/climate/autumn-img-.jpg"
    }
    else{
        this.backGroundImage="assets/images/climate/winter-img.jpg"
    }
  }
  handleSearch(value:string)
  {
    this.isSearchvalue=value
    if(value=="")
    {
    this.diary.DIARIES=this.diaries
    }
    else
    this.diary.DIARIES=this.diary.DIARIES.filter(
      (diary)=>diary.mood.includes(value) || diary.text.includes(value)
    )
  }
handleTheme(){
  if(this.diary.theme=='dark'){
    this.diary.theme='light'
  }
  else
    this.diary.theme='dark'

}
}

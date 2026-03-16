import { Component } from '@angular/core';
import { FormBuilder, Validators, ɵInternalFormsSharedModule,ReactiveFormsModule } from '@angular/forms';
import { DiaryService } from '../../services/diarylist.services';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-add-diary',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-diary.html',
  styleUrl: './add-diary.css',

})
export class AddDiary {
  constructor(public diary:DiaryService){}
  mood:string=""
  fn = new FormBuilder()

  form = this.fn.group({
    text : ['',[Validators.required]],
  })

  getDate():string{
  const today = new Date();
      const year = today.getFullYear(); 
      const month = String(today.getMonth() + 1).padStart(2, '0'); 
      const day = String(today.getDate()).padStart(2, '0'); 
      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate
  }

  onSubmit(){
    if(this.form.value.text==""||this.form.value.text==null){
      return
    }
   
    let newdiary = 
    {
      
      id:this.diary.DIARIES.length+1,
      date:(this.getDate() as string),
      mood:this.mood,
      text:this.form.value.text


    }
    this.diary.addDiary(newdiary)



  }
}

  // {
  //   id: 1,
  //   date: new Date("2026-03-01"),
  //   mood: "happy",
  //   text: "Today I went for a long walk in the park and felt very relaxed."
  // },
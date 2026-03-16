import { Injectable } from '@angular/core';
import { Diary } from '../models/diary.model';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute, RouterLink } from '@angular/router';
@Injectable({providedIn:'root'})
export class DiaryService{

    constructor(public router: Router){}
        DIARIES: Diary[] = [
    {
        id: 1,
        date: "2026-03-01",
        mood: "happy",
        text: `
        Lorem ipsum dolor sit amet . The graphic and typographic operators know this well, in reality all the professions dealing with the universe of communication have a stable relationship with these words, but what is it? Lorem ipsum is a dummy text without any sense.

It is a sequence of Latin words that, as they are positioned, do not form sentences with a complete sense, but give life to a test text useful to fill spaces that will subsequently be occupied from ad hoc texts composed by communication professionals.

It is certainly the most famous placeholder text even if there are different versions distinguishable from the order in which the Latin words are repeated.

Lorem ipsum contains the typefaces more in use, an aspect that allows you to have an overview of the rendering of the text in terms of font choice and font size .

When referring to Lorem ipsum, different expressions are used, namely fill text , fictitious text , blind text or placeholder text : in short, its meaning can also be zero, but its usefulness is so clear as to go through the centuries and resist the ironic and modern versions that came with the arrival of the web.
        `
    },
    {
        id: 2,
        date: "2026-03-02",
        mood: "sad",
        text: "Felt a bit lonely today. Missed talking to my friends."
    },
    {
        id: 3,
        date: "2026-03-03",
        mood: "excited",
        text: "Got a new book! Can’t wait to start reading it tonight."
    },
    {
        id: 4,
        date: "2026-03-04",
        mood: "tired",
        text: "Worked a lot today. Feeling exhausted but accomplished."
    },
    ];
theme: "dark" | "light" = "light";
    getDiary(id:any):Diary{
        return this.DIARIES.filter((diary)=>diary.id==id)[0]
    }

    delDiary(id:number){
        this.DIARIES=this.DIARIES.filter((diary)=>diary.id!=id)
        this.router.navigate(['/'])
    }

    addDiary(diary:Diary):void{
        this.DIARIES.push(diary) 
    }

//   transformDate(date:any) {
//     return this.datePipe.transform(date, 'yyyy-MM-dd');
//   }

}
import { Routes } from '@angular/router';
import { Body } from './features/body/body';
import { AddDiary } from './features/add-diary/add-diary';
import { ViewDiary } from './features/view-diary/view-diary';

export const routes: Routes = [{path:'',component:Body},{path:'add',component:AddDiary},{path:'view/:id',component:ViewDiary}];

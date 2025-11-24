import { Routes } from '@angular/router';

import { DefaultTemplateComponent } from './components/default-template/default-template.component';
import { SecondaryTemplateComponent } from './components/secondary-template/secondary-template.component';

import { HomepageComponent } from './components/pages/homepage.component';
import { LoginComponent } from './components/pages/login.component';
import { ProfilComponent } from './components/pages/profil.component';
import { AboutComponent } from './components/pages/about.component';

export const routes: Routes = [
  {
    path: '',
    component: DefaultTemplateComponent,
    children: [
      { path: '', component: HomepageComponent, pathMatch: 'full' },
      { path: 'about', component: AboutComponent }
    ]
  },
  {
    path: '',
    component: SecondaryTemplateComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'profil', component: ProfilComponent }
    ]
  }
];

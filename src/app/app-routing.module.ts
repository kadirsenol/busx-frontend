import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from '../layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,  // Layout her zaman render olacak
    children: [
      {
        path: 'gen',
        loadChildren: () =>
          import('../modules/gen/gen.module').then(m => m.GenModule)
      },
      {
        path: '',
        redirectTo: 'gen',
        pathMatch: 'full'  // açılışta otomatik /gen
      }
    ]
  },
  { path: '**', redirectTo: '' }  // bilinmeyen path'ler /gen'e yönlensin
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

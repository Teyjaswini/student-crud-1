import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StudentDashboardComponent } from './shared/components/student-dashboard/student-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from './shared/components/material/material.module';
import { StudentService } from './shared/components/service/student.service';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';
import { StdTableComponent } from './shared/components/student-table/student-table.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentDashboardComponent,
    GetConfirmComponent,
    StudentFormComponent,
    StdTableComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MaterialModule
  ],
  providers: [StudentService],
  bootstrap: [AppComponent]
})
export class AppModule { }
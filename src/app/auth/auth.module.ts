import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';

@NgModule({
  imports: [CommonModule, FormsModule, LoginComponent],  // standalone म्हणून import करा
  exports: [LoginComponent],  // जर दुसऱ्या module मध्ये वापरायचा असेल तर export करा
})
export class AuthModule {}

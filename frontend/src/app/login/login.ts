import { Component} from '@angular/core';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from './login.service';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  readonly form : FormGroup;
  
  constructor( private router: Router,private fb: NonNullableFormBuilder,private _loginService:LoginService){
    this.form = this.fb.group({
      email:['',[Validators.required]],
      password:['',[Validators.required]],
    });
  }
  isInvalid(name: 'email' | 'password'):boolean{
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let formValue = this.form.value;
    this._loginService.login(formValue).subscribe(
      response => {console.log('success', response);
        this.router.navigate(['/dashboard']);
      },
      error => console.log('error',error)
    );
    
  }
}
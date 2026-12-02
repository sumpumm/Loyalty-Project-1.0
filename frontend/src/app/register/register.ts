import { Component, inject, signal } from '@angular/core';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RegisterService } from './register.service';
import { response } from 'express';
// type AccountType = 'customer' | 'business';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['../login/login.css', './register.css'],
})

export class Register {
  readonly form:FormGroup;

  constructor(private fb: NonNullableFormBuilder, private route: ActivatedRoute,private _registerService: RegisterService){
    this.form = this.fb.group({
      firstName: ['',[Validators.required]],
      lastName:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      number:['',[Validators.required,Validators.minLength(10),Validators.maxLength(10)]],
      password:['',[Validators.required,Validators.minLength(8)]],
    });
  }

  isInvalid(name: 'firstName' | 'lastName' | 'email' | 'number' | 'password'):boolean{
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  onSubmit():void{
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let formValue = this.form.value;
    this._registerService.register(formValue).subscribe(
      response => console.log('success', response),
      error => console.log('error',error)
    );
    console.log(formValue);
  }
}
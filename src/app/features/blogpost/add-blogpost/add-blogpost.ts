import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { maxLength, validate } from '@angular/forms/signals';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-blogpost',
  styleUrl: './add-blogpost.css',
  templateUrl: './add-blogpost.html',
})
export class AddBlogpost {
  addblopostform=new FormGroup({
    title:new FormControl<string>('text',{
      nonNullable:true,
      validators:[Validators.required,Validators.minLength(10),Validators.maxLength(50)]
  }),
  shortdescription:new FormControl<string>('', {
    nonNullable:true,
    validators:[Validators.required,Validators.minLength(10),Validators.maxLength(500)]
  }),
  content:new FormControl<string>('',{
    nonNullable:true,
    validators:[Validators.required,Validators.minLength(50)]
  }),
  FeatureImageURL:new FormControl<string>('',{
    nonNullable:true,
    validators:[Validators.required,Validators.minLength(10),Validators.maxLength(200)]
  }),
  URLHandle:new FormControl<string>('',{
    nonNullable:true,
     validators:[Validators.required,Validators.minLength(10),Validators.maxLength(200)]
  }),
  publishedDate:new FormControl<Date>(new Date(),{
    nonNullable:true,
    validators:[Validators.required]
  }),
    Author:new FormControl<string>('',{
    nonNullable:true,
     validators:[Validators.required,Validators.minLength(10),Validators.maxLength(200)]
  }),
  isVisible:new FormControl<boolean>(false,{
    nonNullable:true,
    validators:[Validators.required]
  })
  })
 Onsubmit(){
  const formRawValue=this.addblopostform.getRawValue();
  console.log(formRawValue);
 }
  
}

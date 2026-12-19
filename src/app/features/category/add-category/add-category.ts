import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { min } from 'rxjs';
import { AddCategoryRequest } from '../Models/category.model';
import { CategoryService } from '../../services/category-service';
import { Router } from '@angular/router';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-category',
  styleUrl: './add-category.css',
  templateUrl: './add-category.html',
})
export class AddCategory {
  private categorService=inject(CategoryService);
  private router=inject(Router);
  constructor(){
    effect(()=>{
  if(this.categorService.addcategorystatus()==='success')
  {
    this.categorService.addcategorystatus.set('idle'); 
    this.router.navigate(['admin','categories']);
  }
   if(this.categorService.addcategorystatus()==='error')
  {
    console.error("Add request category failed");
  }
})
  }

addCategoryFormGroup =new FormGroup({
  name:new FormControl<string>('',{nonNullable:true,
    validators:[Validators.required,Validators.minLength(4)],}),
    urlHandle:new FormControl<string>('',{nonNullable:true,
      validators:[Validators.maxLength(50)]
    })
});
Onsubmit(){
//  console.log(this.addCategoryFormGroup.getRawValue());
const addcatergoryFormvalue=this.addCategoryFormGroup.getRawValue();

const addcategoryRequestDto :AddCategoryRequest={
  name:addcatergoryFormvalue.name,
  urlHandle:addcatergoryFormvalue.urlHandle
};
this.categorService.addcategory(addcategoryRequestDto);

}
}

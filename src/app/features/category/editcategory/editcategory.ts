import { Component, effect, inject, input } from '@angular/core';
import { CategoryService } from '../../services/category-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { updatecategory } from '../Models/category.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-editcategory',
  styleUrl: './editcategory.css',
  templateUrl: './editcategory.html',
})
export class Editcategory {
  constructor(){
    effect(()=>{
      if(this.categoryservice.editcategorystatus()==='success'){
        this.categoryservice.editcategorystatus.set('idle');
        this.router.navigate(['/admin/categories']);
      }
      if(this.categoryservice.editcategorystatus()==='error')
      {
        this.categoryservice.editcategorystatus.set('idle');
        console.log("there is an error");
      }

      })
  }
id=input<string>();
private router=inject(Router);
private categoryservice=inject(CategoryService);
categoryResourceRef=this.categoryservice.getCategoryByid(this.id);
categoryresponse=this.categoryResourceRef.value;

editCategoryFormGroup =new FormGroup({
  name:new FormControl<string>('',{nonNullable:true,
    validators:[Validators.required,Validators.minLength(4)],}),
    urlHandle:new FormControl<string>('',{nonNullable:true,
      validators:[Validators.maxLength(50)]
    })
});
get nameFormControl(){
  return this.editCategoryFormGroup.controls.name;
}
get urlhandleFormControl(){
  return this.editCategoryFormGroup.controls.urlHandle;
}
effectRef= effect(()=>{
this.editCategoryFormGroup.controls.name.patchValue(this.categoryresponse()?.name ?? '');
this.editCategoryFormGroup.controls.urlHandle.patchValue(this.categoryresponse()?.urlHandle ?? '');
})
Onsubmit(){
  const id =this.id();
  if(!this.editCategoryFormGroup.valid || !id){
    return ;
  }
  const formrawvalue= this.editCategoryFormGroup.getRawValue();
  const updatecategoryDto:updatecategory={
    name:formrawvalue.name,
    urlHandle:formrawvalue.urlHandle
  };
  this.categoryservice.updatecategory(id ,updatecategoryDto)
}
deleteCategory(){
  const id=this.id();
  if(!id){
    return ;
  }
  this.categoryservice.deleteCategoryById(id).subscribe({
    next :() =>{
     this.router.navigate(['admin/categories'])
    },
    error:() =>{
      console.error("there is an error");
    }
  });
}
}

import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { AddCategoryRequest, Category, updatecategory } from '../category/Models/category.model';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
 providedIn:'root'
})
export class CategoryService {
    private http=inject(HttpClient) ;
    addcategorystatus=signal<'idle'|'loading'|'error'|'success'>('idle')
    editcategorystatus=signal<'idle'|'loading'|'error'|'success'>('idle')
    addcategory(Category:AddCategoryRequest){
        this.addcategorystatus.set('loading');
        this.http.post<void>(`${environment.api.baseUrl}/category`,Category).subscribe({
            next:() => {
                this.addcategorystatus.set('success');
            },
            error:()=>{
                this.addcategorystatus.set('error');
            },
        });

    }
    getAllCategories(){
       return  httpResource<Category[]>(()=>`${environment.api.baseUrl}/category`);

    }
    getCategoryByid(id:InputSignal<string | undefined>){
      return  httpResource<Category>(()=>`${environment.api.baseUrl}/category/${id()}`);
       console.log(id);
    }
    updatecategory(id:string, updatecategoryDto:updatecategory){
         this.editcategorystatus.set('loading');
        this.http.put<void>(`${environment.api.baseUrl}/category/${id}`,updatecategoryDto).subscribe({
               next: () =>{
                this.editcategorystatus.set('success')
               },
               error : ()=>{
                this.editcategorystatus.set('error')
               }
        }        
        )
    }
    deleteCategoryById(id:string):Observable<void>{
        return this.http.delete<void>(`${environment.api.baseUrl}/category/${id}`)
    }
} 


import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category-service';
@Component({
  imports: [RouterLink],
  selector: 'app-category-list',
  styleUrl: './category-list.css',
  templateUrl: './category-list.html',
})
export class CategoryList {
  private categoryService=inject(CategoryService);
  private  getAllCategoriesRef= this.categoryService.getAllCategories();

  isLoading =this.getAllCategoriesRef.isLoading;
  isError=this.getAllCategoriesRef.error ;
  value=this.getAllCategoriesRef.value;

 
}

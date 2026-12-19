import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { CategoryList } from './features/category/category-list/category-list';
import { AddCategory } from './features/category/add-category/add-category';
import { Editcategory } from './features/category/editcategory/editcategory';
import { BlogList } from './features/blogpost/blog-list/blog-list';
import { AddBlogpost } from './features/blogpost/add-blogpost/add-blogpost';


export const routes: Routes = [
{path:'admin/categories',
component:CategoryList
},
{path:'admin/categories/add',
component:AddCategory
},
{path:'admin/categories/edit/:id',
component:Editcategory
},
{
    path:'admin/blogposts',
    component:BlogList
},
{
    path:'admin/blogposts/add',
    component:AddBlogpost
}
];

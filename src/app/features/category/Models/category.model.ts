export interface AddCategoryRequest{
    name:string;
    urlHandle:string;
}
export interface updatecategory{
    name:string;
    urlHandle:string;
}
export interface Category{
    id:string;
    name:string;
    urlHandle: string ;
}

export interface AddBlogpostDTO{
     title:string;
     shortdescription:string;
     conten:string;
     
}
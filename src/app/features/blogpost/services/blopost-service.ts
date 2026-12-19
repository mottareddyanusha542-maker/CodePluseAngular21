import { Service,Injectable, inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {AddBlogpostRequest, Blogpost } from '../Models/blogpost.model';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';



@Injectable({
 providedIn:'root'
})
export class BlopostService {
     private http=inject(HttpClient) ;
     apiurl=environment;
     createBlogPost(data: AddBlogpostRequest):Observable<Blogpost>{
       return this.http.post<Blogpost>(`${this.http}/api/BlogPosts`,data);
     }
}

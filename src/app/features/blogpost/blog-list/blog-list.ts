import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-blog-list',
  styleUrl: './blog-list.css',
  templateUrl: './blog-list.html',
})
export class BlogList {}

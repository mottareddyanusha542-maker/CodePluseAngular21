export interface AddBlogpostRequest{
    title:string;
    ShortDescription:string;
    Content :string;
   FeatureImageURL :string;
    URLHandle :string;
    publishedDate :Date;
    Author:string
    IsVisible:boolean;
}
export interface Blogpost{
    title:string;
    ShortDescription:string;
    Content :string;
    FeatureImageURL :string;
    URLHandle :string;
    publishedDate :Date;
    Author:string
    IsVisible:boolean;
}
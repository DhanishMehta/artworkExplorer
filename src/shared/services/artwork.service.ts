import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ArtworkService {
  rootLink = 'https://api.artic.edu/api/v1/artworks';
  imageRootLink = 'https://www.artic.edu/iiif/2';
  fields = 'id,api_model,api_link,title,date_display,artist_display,place_of_origin,dimensions,credit_line,publication_history,exhibition_history,provenance_text,image_id';

  SFLItems: number[] = [];
  savedForLaterItems$: Observable<number[]> = of(this.SFLItems);

  constructor(private http: HttpClient) {}

  getImageByID(image_id: string): string {
    return this.imageRootLink + '/' + image_id + '/full/843,/0/default.jpg';
  }
}
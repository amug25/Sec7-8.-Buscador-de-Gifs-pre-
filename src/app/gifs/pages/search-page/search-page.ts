import { Component } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.html',
})
export default class SearchPageComponent {
  onSearch(query: string) {
    console.log({ query });
  }
}

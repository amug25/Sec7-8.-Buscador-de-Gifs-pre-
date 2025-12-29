import { Component, inject } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list';
import { GifService } from '../../services/gifs.service';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.html',
})
export default class SearchPageComponent {
  gifService = inject(GifService); //inject es como pedir una herramienta que ya existe en la app (quiero usar el GifService)
  onSearch(query: string) {
    this.gifService.searchGifs(query); //queremos la función searchGifs que hay en la clase gifService (GifService original)
  }
}

import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list';
import { GifService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.html',
})
export default class SearchPageComponent {
  gifService = inject(GifService); //inject es como pedir una herramienta que ya existe en la app (quiero usar el GifService)

  gifs = signal<Gif[]>([]);

  onSearch(query: string) {
    this.gifService.searchGifs(query).subscribe((respuesta) => {
      this.gifs.set(respuesta);
    }); //queremos la función searchGifs que hay en la clase gifService (GifService original)
  }
}

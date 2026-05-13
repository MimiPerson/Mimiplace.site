import { Component, signal } from '@angular/core';
import streamLocations from '../assets/streamLocations.json' with { type: 'json' };
import { HtmlParser } from '@angular/compiler';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {

  streamLocations = streamLocations;


  projects = [
    {
      "name": "Minesweeper Witsend",
      "description": "A minesweeper game that can be used on witsend",
      "url": "https://mimiplace.site/minesweeper-witsend"
    }
  ]
  protected readonly title = signal('mimiplace.site');
}

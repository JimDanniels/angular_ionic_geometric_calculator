import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Circulo } from '../../figuras'; // Jerarquía de clases según UML

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CirculoComponent {
  radio: number = 0;
  resultado: string = "";

  calcular() {
    const circulo = new Circulo(this.radio);
    const p = circulo.calcularPerimetro();
    this.resultado = `El perímetro es ${p.toFixed(2)} cm`;
  }
}
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Cliente } from '../models/cliente';
import { StorageService } from '../services/local-storage.service';


@Component({
  selector: 'app-reserva-de-viagens',
  standalone: false,
  templateUrl: './reserva-de-viagens.html',
  styleUrl: './reserva-de-viagens.css'
})
export class ReservaDeViagens implements OnInit {
 cliente: Cliente = {};
 formReserva: FormGroup;
 
   constructor(private storageService: StorageService) {
      this.formReserva = new FormGroup({
      destino: new FormControl(null, [Validators.required]),
      dataIda: new FormControl(null, [Validators.required]),
      dataVolta: new FormControl(null, [Validators.required]),
      numPassageiros: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required,
      Validators.email]),
    }) }
  ngOnInit(): void {
    const dadosSalvos = localStorage.getItem('formReserva');
    if (dadosSalvos) {
      this.formReserva.setValue(JSON.parse(dadosSalvos));
    }
    this.formReserva.valueChanges.subscribe(valores => {
      localStorage.setItem('formReserva', JSON.stringify(valores));
    });
  }

  clear(): void {
    localStorage.clear();
  }
 
    submit() {
      console.log(this.formReserva.value);
    }
}

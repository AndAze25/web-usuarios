import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

    //Inicializar o HttpClient
    http = inject(HttpClient);

    //Inicializar o Router
    router = inject(Router);

    //Mensagem
    msgErro = signal<string>('');

    //Criando o formulário   
    formLogin = new FormGroup({     
      email : new FormControl('', [Validators.required]),     
      senha : new FormControl('', [Validators.required])   
    }); 

  //Função para capturar o evento de submit do formulário   
  autenticar() {     
    //Fazendo uma requisição HTTP POST para a API
    this.http.post('http://localhost:3000/api/auth/login', this.formLogin.value)
      .subscribe({ //capturando o retorno da API
        next: (data: any) => { //resposta de sucesso da API
          //Salvando os dados na sessão do navegador
          sessionStorage.setItem('usuario', JSON.stringify(data));
          //Redirecionar para a rota do dashboard
          this.router.navigate(['/admin/dashboard']);
        },
        error: (e) => {
          this.msgErro.set(e.error.erro);
        } 
      })
  }     
}

import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http'; // ← Adicione isto
import { PagamentoService } from './services/pagamento.service';
import { Transacao, Notificacao } from './models/transacao';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule], // ← Adicione aqui
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private pagamentoService = inject(PagamentoService);

  transacoes: Transacao[] = [];
  transacoesFiltradas: Transacao[] = [];
  searchTerm = '';
  loading = false;
  
  novoPagamento = {
    cliente: '',
    email: '',
    valor: 0
  };

  ngOnInit(): void {
    this.carregarPagamentos();
  }

  carregarPagamentos(): void {
    this.loading = true;
    this.pagamentoService.getPagamentos().subscribe({
      next: (data) => {
        this.transacoes = data;
        this.transacoesFiltradas = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar pagamentos:', err);
        this.loading = false;
      }
    });
  }

  filtrarTransacoes(): void {
    const termo = this.searchTerm.toLowerCase();
    this.transacoesFiltradas = this.transacoes.filter(t =>
      t.cliente.toLowerCase().includes(termo) ||
      t.email.toLowerCase().includes(termo)
    );
  }

  criarPagamento(): void {
    if (!this.novoPagamento.cliente || !this.novoPagamento.email || !this.novoPagamento.valor) {
      alert('Preencha todos os campos!');
      return;
    }

    this.loading = true;
    this.pagamentoService.createPagamento(this.novoPagamento).subscribe({
      next: () => {
        this.carregarPagamentos();
        this.novoPagamento = { cliente: '', email: '', valor: 0 };
        this.loading = false;
        alert('Pagamento criado com sucesso!');
      },
      error: (err) => {
        console.error('Erro ao criar pagamento:', err);
        this.loading = false;
        alert('Erro ao criar pagamento');
      }
    });
  }

  enviarNotificacao(transacao: Transacao): void {
    const notificacao: Notificacao = {
      email: transacao.email,
      mensagem_email: 'Pagamento de R$ ' + transacao.valor.toFixed(2) + ' confirmado! Obrigado ' + transacao.cliente + '.',
      sms: '5592999999999',
      mensagem_sms: 'Pagamento R$ ' + transacao.valor.toFixed(2) + ' recebido!'
    };

    this.pagamentoService.sendNotificacao(notificacao).subscribe({
      next: () => {
        alert('Notificacao enviada com sucesso!');
      },
      error: (err) => {
        console.error('Erro ao enviar notificacao:', err);
        alert('Erro ao enviar notificacao');
      }
    });
  }

  trackByTransacao(index: number, item: Transacao): number {
    return index;
  }
}
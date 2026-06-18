import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transacao, Notificacao } from '../models/transacao';

@Injectable({ providedIn: 'root' })
export class PagamentoService {
  private apiUrl = 'http://localhost:8080/api'; // URL da sua API Go

  constructor(private http: HttpClient) {}

  getPagamentos(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(`${this.apiUrl}/pagamentos`);
  }

  createPagamento(pagamento: any): Observable<Transacao> {
    return this.http.post<Transacao>(`${this.apiUrl}/pagamentos`, pagamento);
  }

  sendNotificacao(notificacao: Notificacao): Observable<any> {
    return this.http.post(`${this.apiUrl}/notificacoes`, notificacao);
  }

  getPagamentoById(id: string): Observable<Transacao> {
    return this.http.get<Transacao>(`${this.apiUrl}/pagamentos/${id}`);
  }
}
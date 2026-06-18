// Interface que representa uma transação de pagamento
export interface Transacao {
  id: string;           // ID único da transação
  cliente: string;      // Nome do cliente
  email: string;        // Email do cliente
  valor: number;        // Valor da transação
  status: string;       // Status (pendente, aprovado, etc)
  data: string;         // Data da transação
}

// Interface que representa uma notificação
export interface Notificacao {
  email: string;           // Email de destino
  mensagem_email: string;  // Mensagem do email
  sms: string;             // Número de SMS
  mensagem_sms: string;    // Mensagem do SMS
}
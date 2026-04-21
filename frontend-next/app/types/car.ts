export interface Car {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  preco_fipe: number;
  imagem_url: string;
  pontos_positivos: string;
  pontos_negativos: string;
  problemas_cronicos: string;
  consumo_cidade?: number;
  consumo_estrada?: number;
  custo_manutencao?: string;
  dica_especialista?: string;
  motorizacao?: string;
  cambio?: string;
  categoria?: string;
  
  // Novos campos técnicos
  cilindrada?: string;
  alimentacao?: string;
  tracao?: string;
  cavalaria?: string;
  torque?: string;
  tipo_motor?: string;
}
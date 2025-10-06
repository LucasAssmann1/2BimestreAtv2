export interface FormData {
  nome: string;
  idade: string; // Mantemos como string por causa do TextInput
  sexo: 'Masculino' | 'Feminino' | 'Outro' | '';
  limite: number;
  estudante: boolean;
}

export interface FormErrors {
  nome?: string;
  idade?: string;
  sexo?: string;
}
import { z } from 'zod';

/**
 * SCHEMA DE PERFIL
 * Campos obrigatórios e opcionais com mensagens em português.
 */
export const profileSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  
  // O .or(z.literal('')) permite que o campo fique vazio no formulário sem dar erro
  email: z.string().email("Formato de email inválido").optional().or(z.literal('')),
  
  bio: z.string()
    .max(160, "A bio deve ter no máximo 160 caracteres")
    .optional(),
  
  website: z.string().url("Insira uma URL válida (ex: https://google.com)").optional().or(z.literal('')),
});

/**
 * SCHEMA DE ENDEREÇO
 * Validação de CEP usando Regex e Refine.
 */
export const addressSchema = z.object({
  street: z.string().min(1, "A rua é obrigatória"),
  number: z.string().min(1, "O número é obrigatório"),
  city: z.string().min(1, "A cidade é obrigatória"),
  state: z.string().length(2, "Use a sigla do estado (ex: SP)"),
  
  cep: z.string()
    .min(1, "O CEP é obrigatório")
    .regex(/^\d{5}-\d{3}$|^\d{8}$/, "CEP deve estar no formato 00000-000 ou apenas números")
    .refine((value) => {
      const cleanCep = value.replace(/\D/g, '');
      return cleanCep.length === 8;
    }, "CEP inválido"),
});
const FIELD_LABELS: Record<string, string> = {
  email: 'e-mail',
  password: 'senha',
  name: 'nome',
  company_id: 'CNPJ',
  'company id': 'CNPJ',
  company_name: 'nome da empresa',
  'company name': 'nome da empresa',
  enterprise_id: 'empresa',
  'enterprise id': 'empresa',
  description: 'descrição',
  amount: 'valor',
  value: 'valor',
  date: 'data',
  issue_date: 'data de emissão',
  'issue date': 'data de emissão',
  due_date: 'data de vencimento',
  'due date': 'data de vencimento',
  payment_date: 'data de pagamento',
  'payment date': 'data de pagamento',
  reference: 'referência',
  number: 'número',
  file: 'arquivo',
  type: 'tipo',
  status: 'status',
  nf_url: 'URL da nota fiscal',
  'nf url': 'URL da nota fiscal',
  state: 'estado',
  city: 'cidade',
  address: 'endereço',
  contact: 'contato',
};

const EXACT_TRANSLATIONS: Record<string, string> = {
  'invalid credentials': 'E-mail ou senha inválidos. Verifique seus dados.',
  'could not create token': 'Não foi possível iniciar sua sessão. Tente novamente.',
  'unauthenticated.': 'Sua sessão expirou. Faça login novamente.',
  unauthenticated: 'Sua sessão expirou. Faça login novamente.',
  'this action is unauthorized.': 'Você não tem permissão para realizar esta ação.',
  'too many attempts.': 'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.',
  'invalid year filter.': 'Ano de filtro inválido.',
  'invalid date filter.': 'Data de filtro inválida.',
  'invalid month filter. must be between 1 and 12': 'Mês de filtro inválido. Informe um valor entre 1 e 12.',
  'network error': 'Não foi possível conectar ao servidor. Verifique sua conexão com a internet.',
  'server error': 'Erro interno no servidor. Tente novamente em instantes.',
  'the given data was invalid.': 'Os dados informados são inválidos. Verifique os campos e tente novamente.',
};

interface ValidationPattern {
  regex: RegExp;
  format: (match: RegExpMatchArray) => string;
}

const VALIDATION_PATTERNS: ValidationPattern[] = [
  {
    regex: /^the (.+?) has already been taken\.?$/i,
    format: (match) => {
      const field = match[1].toLowerCase();
      if (field === 'email') {
        return 'Este e-mail já está cadastrado. Faça login ou utilize outro endereço.';
      }
      if (field === 'company id' || field === 'company_id') {
        return 'Este CNPJ já está cadastrado no sistema.';
      }
      return `Este ${getFieldLabel(field)} já está em uso.`;
    },
  },
  {
    regex: /^the (.+?) field is required\.?$/i,
    format: (match) => `O campo ${getFieldLabel(match[1])} é obrigatório.`,
  },
  {
    regex: /^the (.+?) field must be a valid email address\.?$/i,
    format: () => 'Informe um endereço de e-mail válido.',
  },
  {
    regex: /^the (.+?) field confirmation does not match\.?$/i,
    format: (match) => `A confirmação de ${getFieldLabel(match[1])} não coincide.`,
  },
  {
    regex: /^the (.+?) field must be at least (\d+) characters\.?$/i,
    format: (match) =>
      `O campo ${getFieldLabel(match[1])} deve ter no mínimo ${match[2]} caracteres.`,
  },
  {
    regex: /^the (.+?) field must not be greater than (\d+) characters\.?$/i,
    format: (match) =>
      `O campo ${getFieldLabel(match[1])} deve ter no máximo ${match[2]} caracteres.`,
  },
  {
    regex: /^the (.+?) field must be (\d+) characters\.?$/i,
    format: (match) => `O campo ${getFieldLabel(match[1])} deve ter ${match[2]} caracteres.`,
  },
  {
    regex: /^the (.+?) field must not be greater than (\d+) kilobytes\.?$/i,
    format: (match) => `O arquivo não pode ultrapassar ${match[2]} KB.`,
  },
  {
    regex: /^the (.+?) field must be a file of type: (.+?)\.?$/i,
    format: (match) => `Formato inválido. Envie um arquivo do tipo: ${match[2]}.`,
  },
  {
    regex: /^the (.+?) field must be a number\.?$/i,
    format: (match) => `O campo ${getFieldLabel(match[1])} deve conter um número válido.`,
  },
  {
    regex: /^the (.+?) field must be a valid date\.?$/i,
    format: (match) => `Informe uma data válida para ${getFieldLabel(match[1])}.`,
  },
  {
    regex: /^the (.+?) field must be true or false\.?$/i,
    format: (match) => `Valor inválido para ${getFieldLabel(match[1])}.`,
  },
  {
    regex: /^the selected (.+?) is invalid\.?$/i,
    format: (match) => `O valor selecionado para ${getFieldLabel(match[1])} é inválido.`,
  },
];

function getFieldLabel(rawField: string): string {
  const normalized = rawField.trim().toLowerCase();
  return FIELD_LABELS[normalized] || normalized.replace(/_/g, ' ');
}

/**
 * Traduz mensagens de validação e erro retornadas pela API Laravel ou pelo Axios para pt-BR.
 */
export function translateApiMessage(rawMessage: string, fallback: string): string {
  const cleaned = rawMessage
    .trim()
    .replace(/\s*\(and \d+ more errors?\)\.?$/i, '')
    .trim();

  if (!cleaned) return fallback;

  const exactMatch = EXACT_TRANSLATIONS[cleaned.toLowerCase()];
  if (exactMatch) return exactMatch;

  for (const { regex, format } of VALIDATION_PATTERNS) {
    const match = cleaned.match(regex);
    if (match) {
      return format(match);
    }
  }

  if (/^timeout of \d+ms exceeded/i.test(cleaned)) {
    return 'O servidor demorou para responder. Tente novamente em alguns segundos.';
  }

  // Evita exibir mensagens genéricas em inglês não mapeadas caso venham da API/Axios
  if (/^(the |invalid |failed |could not |request failed|sqlstate)/i.test(cleaned)) {
    return fallback;
  }

  return cleaned;
}

/**
 * Extrai a mensagem mais específica de um erro Axios/Laravel já traduzida para português.
 */
export function getApiErrorMessage(
  error: any,
  fallback = 'Ocorreu um erro inesperado. Tente novamente.'
): string {
  const validationErrors = error?.response?.data?.errors;
  if (validationErrors && typeof validationErrors === 'object') {
    const firstFieldErrors = Object.values(validationErrors)[0];
    if (Array.isArray(firstFieldErrors) && typeof firstFieldErrors[0] === 'string') {
      return translateApiMessage(firstFieldErrors[0], fallback);
    }
  }

  const rawMessage = error?.response?.data?.message;
  if (typeof rawMessage === 'string' && rawMessage.trim()) {
    return translateApiMessage(rawMessage, fallback);
  }

  if (error?.code === 'ECONNABORTED') {
    return 'O servidor demorou para responder. Tente novamente em alguns segundos.';
  }

  if (typeof error?.message === 'string' && error.message.trim()) {
    return translateApiMessage(error.message, fallback);
  }

  return fallback;
}

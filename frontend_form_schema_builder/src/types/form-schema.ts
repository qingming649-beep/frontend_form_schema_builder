export type FieldType = 'text' | 'number' | 'select' | 'radio' | 'checkbox' | 'date' | 'datetime' | 'textarea' | 'group' | 'array';

export interface ValidationRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: string;
  validator?: (value: any) => boolean | string;
}

export interface ConditionalRule {
  field: string;
  value: any;
  operator?: '==' | '!=' | '>' | '<' | '>=' | '<=' | 'in' | 'notIn';
}

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface FieldSchema {
  key: string;
  type: FieldType;
  label?: string;
  placeholder?: string;
  default?: any;
  disabled?: boolean;
  hidden?: boolean;
  rules?: ValidationRule[];
  options?: SelectOption[];
  min?: number;
  max?: number;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  description?: string;
  fields?: FieldSchema[];
  itemSchema?: FieldSchema;
  showWhen?: ConditionalRule | ConditionalRule[];
  multiple?: boolean;
  step?: number;
}

export interface FormSchema {
  title?: string;
  description?: string;
  fields: FieldSchema[];
}

export interface FormErrors {
  [key: string]: string[];
}

export interface FormValues {
  [key: string]: any;
}

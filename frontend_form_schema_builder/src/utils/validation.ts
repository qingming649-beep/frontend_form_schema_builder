import type { ValidationRule, FieldSchema, FormValues, FormErrors } from '@/types/form-schema';

export function isEmptyValue(value: any): boolean {
  if (value === null || value === undefined || value === '') {
    return true;
  }
  if (Array.isArray(value) && value.length === 0) {
    return true;
  }
  return false;
}

export function validateField(
  value: any,
  schema: FieldSchema,
  allValues: FormValues
): string[] {
  const errors: string[] = [];
  const rules = schema.rules || [];

  for (const rule of rules) {
    const error = validateRule(value, rule, schema, allValues);
    if (error) {
      errors.push(error);
    }
  }

  if (schema.required && isEmptyValue(value)) {
    errors.push(schema.label ? `${schema.label}不能为空` : '此字段不能为空');
  }

  if (!isEmptyValue(value)) {
    if (schema.minLength !== undefined && String(value).length < schema.minLength) {
      errors.push(`最小长度不能少于${schema.minLength}个字符`);
    }

    if (schema.maxLength !== undefined && String(value).length > schema.maxLength) {
      errors.push(`最大长度不能超过${schema.maxLength}个字符`);
    }

    if (schema.type === 'number') {
      const numValue = Number(value);
      if (!isNaN(numValue)) {
        if (schema.min !== undefined && numValue < schema.min) {
          errors.push(`值不能小于${schema.min}`);
        }
        if (schema.max !== undefined && numValue > schema.max) {
          errors.push(`值不能大于${schema.max}`);
        }
      }
    }

    if (schema.pattern && !new RegExp(schema.pattern).test(String(value))) {
      errors.push('格式不正确');
    }
  }

  return errors;
}

function validateRule(
  value: any,
  rule: ValidationRule,
  schema: FieldSchema,
  _allValues: FormValues
): string | null {
  if (rule.required && isEmptyValue(value)) {
    return rule.message || (schema.label ? `${schema.label}不能为空` : '此字段不能为空');
  }

  if (!isEmptyValue(value)) {
    if (rule.min !== undefined) {
      if (schema.type === 'number') {
        const numValue = Number(value);
        if (!isNaN(numValue) && numValue < rule.min) {
          return rule.message || `值不能小于${rule.min}`;
        }
      } else if (String(value).length < rule.min) {
        return rule.message || `最小长度不能少于${rule.min}个字符`;
      }
    }

    if (rule.max !== undefined) {
      if (schema.type === 'number') {
        const numValue = Number(value);
        if (!isNaN(numValue) && numValue > rule.max) {
          return rule.message || `值不能大于${rule.max}`;
        }
      } else if (String(value).length > rule.max) {
        return rule.message || `最大长度不能超过${rule.max}个字符`;
      }
    }

    if (rule.pattern && !new RegExp(rule.pattern).test(String(value))) {
      return rule.message || '格式不正确';
    }
  }

  return null;
}

export function validateForm(
  values: FormValues,
  schemas: FieldSchema[],
  parentPath: string = ''
): FormErrors {
  const errors: FormErrors = {};

  for (const schema of schemas) {
    const fieldKey = parentPath ? `${parentPath}.${schema.key}` : schema.key;
    const value = getValueByPath(values, fieldKey);

    if (schema.type === 'array' && schema.itemSchema && Array.isArray(value)) {
      value.forEach((item, index) => {
        const itemPath = `${fieldKey}[${index}]`;
        if (schema.itemSchema.fields) {
          const itemErrors = validateForm(
            { [itemPath]: item },
            schema.itemSchema.fields,
            itemPath
          );
          Object.assign(errors, itemErrors);
        } else {
          const itemFieldSchema = { ...schema.itemSchema, key: itemPath };
          const itemErrors = validateField(item, itemFieldSchema, values);
          if (itemErrors.length > 0) {
            errors[itemPath] = itemErrors;
          }
        }
      });
    } else if (schema.type === 'group' && schema.fields) {
      const groupErrors = validateForm(values, schema.fields, fieldKey);
      Object.assign(errors, groupErrors);
    } else {
      const fieldErrors = validateField(value, schema, values);
      if (fieldErrors.length > 0) {
        errors[fieldKey] = fieldErrors;
      }
    }
  }

  return errors;
}

export function getValueByPath(obj: any, path: string): any {
  if (!path) return obj;
  
  const keys = path.split(/\./).flatMap(key => {
    const match = key.match(/^([^\[]+)(?:\[(\d+)\])?$/);
    if (match) {
      return match[2] ? [match[1], parseInt(match[2])] : [match[1]];
    }
    return [key];
  });

  let result = obj;
  for (const key of keys) {
    if (result === null || result === undefined) {
      return undefined;
    }
    result = Array.isArray(result) && typeof key === 'number'
      ? result[key]
      : typeof key === 'string' ? result[key] : result[key];
  }
  return result;
}

export function setValueByPath(obj: any, path: string, value: any): void {
  if (!path) return;
  
  const keys = path.split(/\./).flatMap(key => {
    const match = key.match(/^([^\[]+)(?:\[(\d+)\])?$/);
    if (match) {
      return match[2] ? [match[1], parseInt(match[2])] : [match[1]];
    }
    return [key];
  });

  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    
    if (!(key in current) || current[key] === null || current[key] === undefined) {
      current[key] = typeof nextKey === 'number' ? [] : {};
    }
    current = current[key];
  }

  const lastKey = keys[keys.length - 1];
  current[lastKey] = value;
}

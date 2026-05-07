import type { ConditionalRule, FormValues } from '@/types/form-schema';
import { getValueByPath } from './validation';

export function evaluateConditional(
  condition: ConditionalRule | ConditionalRule[] | undefined,
  values: FormValues
): boolean {
  if (!condition) {
    return true;
  }

  const conditions = Array.isArray(condition) ? condition : [condition];
  
  return conditions.every(rule => evaluateSingleRule(rule, values));
}

function evaluateSingleRule(rule: ConditionalRule, values: FormValues): boolean {
  const fieldValue = getValueByPath(values, rule.field);
  const compareValue = rule.value;
  const operator = rule.operator || '==';

  switch (operator) {
    case '==':
      return fieldValue == compareValue;
    case '!=':
      return fieldValue != compareValue;
    case '>':
      return Number(fieldValue) > Number(compareValue);
    case '<':
      return Number(fieldValue) < Number(compareValue);
    case '>=':
      return Number(fieldValue) >= Number(compareValue);
    case '<=':
      return Number(fieldValue) <= Number(compareValue);
    case 'in':
      if (Array.isArray(compareValue)) {
        return compareValue.includes(fieldValue);
      }
      return false;
    case 'notIn':
      if (Array.isArray(compareValue)) {
        return !compareValue.includes(fieldValue);
      }
      return true;
    default:
      return fieldValue == compareValue;
  }
}

export function filterVisibleFields<T extends { showWhen?: ConditionalRule | ConditionalRule[]; hidden?: boolean }>(
  fields: T[],
  values: FormValues
): T[] {
  return fields.filter(field => {
    if (field.hidden) {
      return false;
    }
    return evaluateConditional(field.showWhen, values);
  });
}

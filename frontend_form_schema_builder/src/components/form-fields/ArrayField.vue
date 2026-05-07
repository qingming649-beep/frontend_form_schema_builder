<template>
  <div class="form-group" :class="{ 'form-conditional-hidden': hidden }">
    <label v-if="schema.label" class="form-label" :class="{ required: isRequired }">
      {{ schema.label }}
    </label>
    <p v-if="schema.description" class="form-description">{{ schema.description }}</p>
    
    <div class="form-array-container">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="form-array-item"
      >
        <div class="form-array-item-header">
          <span class="form-array-item-title">
            {{ itemLabel }} #{{ index + 1 }}
          </span>
          <button
            type="button"
            class="form-btn form-btn-danger"
            :disabled="schema.disabled || (items.length <= (schema.min || 0))"
            @click="removeItem(index)"
          >
            删除
          </button>
        </div>
        
        <template v-if="schema.itemSchema?.fields">
          <FormFieldRenderer
            v-for="field in schema.itemSchema.fields"
            :key="field.key"
            :schema="field"
            :parent-path="`${fullPath}[${index}]`"
            :form-values="formValues"
            :errors="errors"
            @update:value="handleNestedUpdate"
            @change="handleNestedChange"
          />
        </template>
        
        <template v-else-if="schema.itemSchema">
          <FormFieldRenderer
            :schema="arrayItemSchema"
            :parent-path="`${fullPath}[${index}]`"
            :form-values="formValues"
            :errors="errors"
            @update:value="handleNestedUpdate"
            @change="handleNestedChange"
          />
        </template>
      </div>
      
      <button
        type="button"
        class="form-btn form-btn-primary"
        :disabled="schema.disabled || (items.length >= (schema.max || Infinity))"
        @click="addItem"
      >
        + 添加{{ itemLabel }}
      </button>
    </div>
    
    <p v-if="errorsForArray && errorsForArray.length > 0" class="form-error">
      {{ errorsForArray[0] }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { FieldSchema, FormValues, FormErrors } from '@/types/form-schema';
import { getValueByPath, setValueByPath } from '@/utils/validation';
import FormFieldRenderer from '../FormFieldRenderer.vue';

interface Props {
  schema: FieldSchema;
  parentPath: string;
  formValues: FormValues;
  errors?: FormErrors;
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  parentPath: '',
  hidden: false
});

const emit = defineEmits<{
  (e: 'update:value', field: string, value: any): void;
  (e: 'change', field: string, value: any): void;
}>();

const fullPath = computed(() => {
  return props.parentPath ? `${props.parentPath}.${props.schema.key}` : props.schema.key;
});

const items = computed(() => {
  const value = getValueByPath(props.formValues, fullPath.value);
  return Array.isArray(value) ? value : [];
});

const itemLabel = computed(() => {
  return props.schema.itemSchema?.label || '项';
});

const arrayItemSchema = computed(() => {
  if (!props.schema.itemSchema) return { key: '', type: 'text' as const };
  return {
    ...props.schema.itemSchema,
    key: ''
  };
});

const isRequired = computed(() => {
  if (props.schema.required) return true;
  if (props.schema.rules?.some(r => r.required)) return true;
  return false;
});

const errorsForArray = computed(() => {
  if (!props.errors) return [];
  return props.errors[fullPath.value] || [];
});

function addItem() {
  const currentItems = [...items.value];
  const newItem = createDefaultValue(props.schema.itemSchema);
  currentItems.push(newItem);
  emit('update:value', fullPath.value, currentItems);
  emit('change', fullPath.value, currentItems);
}

function removeItem(index: number) {
  const currentItems = [...items.value];
  currentItems.splice(index, 1);
  emit('update:value', fullPath.value, currentItems);
  emit('change', fullPath.value, currentItems);
}

function handleNestedUpdate(fieldKey: string, value: any) {
  const currentItems = [...items.value];
  const match = fieldKey.match(/\[(\d+)\]\.?(.+)?$/);
  
  if (match) {
    const index = parseInt(match[1]);
    const subKey = match[2];
    
    if (subKey) {
      if (!currentItems[index]) {
        currentItems[index] = {};
      }
      setValueByPath(currentItems[index], subKey, value);
    } else {
      currentItems[index] = value;
    }
    
    emit('update:value', fullPath.value, currentItems);
  }
}

function handleNestedChange(fieldKey: string, value: any) {
  emit('change', fieldKey, value);
}

function createDefaultValue(schema: FieldSchema | undefined): any {
  if (!schema) return '';
  if (schema.default !== undefined) return schema.default;
  
  switch (schema.type) {
    case 'number':
      return 0;
    case 'checkbox':
      return [];
    case 'group':
      const obj: Record<string, any> = {};
      if (schema.fields) {
        for (const field of schema.fields) {
          obj[field.key] = createDefaultValue(field);
        }
      }
      return obj;
    case 'array':
      return [];
    default:
      return '';
  }
}
</script>

<template>
  <div class="form-container">
    <h2 v-if="schema.title" class="form-title">{{ schema.title }}</h2>
    <p v-if="schema.description" class="form-description">{{ schema.description }}</p>
    
    <FormFieldRenderer
      v-for="field in visibleFields"
      :key="field.key"
      :schema="field"
      :form-values="formValues"
      :errors="errors"
      @update:value="handleValueUpdate"
      @change="handleFieldChange"
    />
    
    <div v-if="showActions" class="form-actions">
      <button type="button" class="form-btn form-btn-primary" @click="handleSubmit">
        {{ submitText }}
      </button>
      <button type="button" class="form-btn" @click="handleReset">
        {{ resetText }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import type { FieldSchema, FormSchema, FormValues, FormErrors } from '@/types/form-schema';
import { validateForm, setValueByPath, getValueByPath } from '@/utils/validation';
import { filterVisibleFields } from '@/utils/conditional';
import FormFieldRenderer from './FormFieldRenderer.vue';

interface Props {
  schema: FormSchema;
  modelValue?: FormValues;
  showActions?: boolean;
  submitText?: string;
  resetText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => ({}),
  showActions: true,
  submitText: '提交',
  resetText: '重置'
});

const emit = defineEmits<{
  (e: 'update:modelValue', values: FormValues): void;
  (e: 'submit', values: FormValues): void;
  (e: 'change', field: string, value: any): void;
  (e: 'validate', errors: FormErrors): void;
}>();

const formValues = reactive<FormValues>({ ...props.modelValue });
const errors = reactive<FormErrors>({});

const visibleFields = computed(() => {
  return filterVisibleFields(props.schema.fields, formValues);
});

watch(
  () => props.modelValue,
  (newVal) => {
    Object.assign(formValues, newVal);
  },
  { deep: true }
);

initializeFormValues();

function initializeFormValues() {
  for (const field of props.schema.fields) {
    if (field.default !== undefined && getValueByPath(formValues, field.key) === undefined) {
      setValueByPath(formValues, field.key, field.default);
    }
  }
  emit('update:modelValue', { ...formValues });
}

function handleValueUpdate(fieldKey: string, value: any) {
  setValueByPath(formValues, fieldKey, value);
  emit('update:modelValue', { ...formValues });
  
  if (errors[fieldKey]) {
    delete errors[fieldKey];
  }
}

function handleFieldChange(fieldKey: string, value: any) {
  emit('change', fieldKey, value);
}

function handleSubmit() {
  const validationErrors = validateForm(formValues, props.schema.fields);
  
  Object.assign(errors, validationErrors);
  emit('validate', validationErrors);
  
  if (Object.keys(validationErrors).length === 0) {
    emit('submit', { ...formValues });
  }
}

function handleReset() {
  Object.keys(formValues).forEach(key => delete formValues[key]);
  Object.assign(formValues, { ...props.modelValue });
  initializeFormValues();
  Object.keys(errors).forEach(key => delete errors[key]);
}

function validate(): boolean {
  const validationErrors = validateForm(formValues, props.schema.fields);
  Object.assign(errors, validationErrors);
  emit('validate', validationErrors);
  return Object.keys(validationErrors).length === 0;
}

function reset(): void {
  handleReset();
}

function getFormValues(): FormValues {
  return { ...formValues };
}

function setFormValues(values: FormValues): void {
  Object.keys(formValues).forEach(key => delete formValues[key]);
  Object.assign(formValues, values);
  emit('update:modelValue', { ...formValues });
}

defineExpose({
  validate,
  reset,
  getFormValues,
  setFormValues
});
</script>

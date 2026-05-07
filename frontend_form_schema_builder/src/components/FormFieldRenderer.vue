<template>
  <component
    :is="fieldComponent"
    :schema="schema"
    :model-value="fieldValue"
    :errors="fieldErrors"
    :hidden="isHidden"
    :parent-path="parentPath"
    :form-values="formValues"
    @update:model-value="handleModelUpdate"
    @change="handleChange"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldSchema, FormValues, FormErrors } from '@/types/form-schema';
import { getValueByPath } from '@/utils/validation';
import { evaluateConditional } from '@/utils/conditional';
import TextField from './form-fields/TextField.vue';
import NumberField from './form-fields/NumberField.vue';
import TextareaField from './form-fields/TextareaField.vue';
import SelectField from './form-fields/SelectField.vue';
import RadioField from './form-fields/RadioField.vue';
import CheckboxField from './form-fields/CheckboxField.vue';
import DateField from './form-fields/DateField.vue';
import GroupField from './form-fields/GroupField.vue';
import ArrayField from './form-fields/ArrayField.vue';

interface Props {
  schema: FieldSchema;
  parentPath?: string;
  formValues: FormValues;
  errors?: FormErrors;
}

const props = withDefaults(defineProps<Props>(), {
  parentPath: ''
});

const emit = defineEmits<{
  (e: 'update:value', field: string, value: any): void;
  (e: 'change', field: string, value: any): void;
}>();

const fieldComponent = computed(() => {
  switch (props.schema.type) {
    case 'text':
      return TextField;
    case 'number':
      return NumberField;
    case 'textarea':
      return TextareaField;
    case 'select':
      return SelectField;
    case 'radio':
      return RadioField;
    case 'checkbox':
      return CheckboxField;
    case 'date':
    case 'datetime':
      return DateField;
    case 'group':
      return GroupField;
    case 'array':
      return ArrayField;
    default:
      return TextField;
  }
});

const fullFieldKey = computed(() => {
  return props.parentPath 
    ? `${props.parentPath}.${props.schema.key}` 
    : props.schema.key;
});

const fieldValue = computed(() => {
  return getValueByPath(props.formValues, fullFieldKey.value);
});

const isHidden = computed(() => {
  if (props.schema.hidden) return true;
  return !evaluateConditional(props.schema.showWhen, props.formValues);
});

const fieldErrors = computed(() => {
  if (!props.errors) return [];
  return props.errors[fullFieldKey.value] || [];
});

function handleModelUpdate(value: any) {
  emit('update:value', fullFieldKey.value, value);
}

function handleChange(value: any) {
  emit('change', fullFieldKey.value, value);
}
</script>

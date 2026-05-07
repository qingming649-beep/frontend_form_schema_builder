<template>
  <div class="form-group" :class="{ 'form-conditional-hidden': hidden }">
    <div v-if="schema.label" class="form-group-title">
      {{ schema.label }}
    </div>
    <p v-if="schema.description" class="form-description">{{ schema.description }}</p>
    <div class="form-nested-group">
      <FormFieldRenderer
        v-for="field in visibleFields"
        :key="field.key"
        :schema="field"
        :parent-path="fullPath"
        :form-values="formValues"
        :errors="errors"
        @update:value="handleValueUpdate"
        @change="handleFieldChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldSchema, FormValues, FormErrors } from '@/types/form-schema';
import { filterVisibleFields } from '@/utils/conditional';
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

const visibleFields = computed(() => {
  if (!props.schema.fields) return [];
  return filterVisibleFields(props.schema.fields, props.formValues);
});

function handleValueUpdate(fieldKey: string, value: any) {
  const fullFieldKey = `${fullPath.value}.${fieldKey}`;
  emit('update:value', fullFieldKey, value);
}

function handleFieldChange(fieldKey: string, value: any) {
  const fullFieldKey = `${fullPath.value}.${fieldKey}`;
  emit('change', fullFieldKey, value);
}
</script>

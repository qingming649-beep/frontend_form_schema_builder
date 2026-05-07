<template>
  <FormFieldWrapper :schema="schema" :label="schema.label" :description="schema.description" :errors="errors" :hidden="hidden">
    <select
      class="form-select"
      :class="{ error: hasError }"
      :value="modelValue"
      :disabled="schema.disabled"
      :multiple="schema.multiple"
      @change="handleChange"
      @blur="handleBlur"
    >
      <option value="">{{ schema.placeholder || '请选择' }}</option>
      <option
        v-for="option in schema.options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
  </FormFieldWrapper>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldSchema } from '@/types/form-schema';
import FormFieldWrapper from './FormFieldWrapper.vue';

interface Props {
  schema: FieldSchema;
  modelValue: string | number | (string | number)[];
  errors?: string[];
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  hidden: false
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | (string | number)[]): void;
  (e: 'change', value: string | number | (string | number)[]): void;
  (e: 'blur'): void;
}>();

const hasError = computed(() => props.errors && props.errors.length > 0);

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  if (props.schema.multiple) {
    const selectedOptions = Array.from(target.selectedOptions);
    const values = selectedOptions.map(opt => {
      const numValue = Number(opt.value);
      return isNaN(numValue) ? opt.value : numValue;
    });
    emit('update:modelValue', values);
  } else {
    const numValue = Number(target.value);
    const value = isNaN(numValue) ? target.value : numValue;
    emit('update:modelValue', value);
  }
}

function handleBlur() {
  emit('blur');
}
</script>

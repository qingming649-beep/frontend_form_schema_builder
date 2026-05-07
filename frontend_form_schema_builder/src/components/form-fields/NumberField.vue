<template>
  <FormFieldWrapper :schema="schema" :label="schema.label" :description="schema.description" :errors="errors" :hidden="hidden">
    <input
      type="number"
      class="form-input"
      :class="{ error: hasError }"
      :value="modelValue"
      :placeholder="schema.placeholder || ''"
      :disabled="schema.disabled"
      :min="schema.min"
      :max="schema.max"
      :step="schema.step"
      @input="handleInput"
      @blur="handleBlur"
    />
  </FormFieldWrapper>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldSchema } from '@/types/form-schema';
import FormFieldWrapper from './FormFieldWrapper.vue';

interface Props {
  schema: FieldSchema;
  modelValue: number | string;
  errors?: string[];
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  hidden: false
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: number | string): void;
  (e: 'change', value: number | string): void;
  (e: 'blur'): void;
}>();

const hasError = computed(() => props.errors && props.errors.length > 0);

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const value = target.value === '' ? '' : Number(target.value);
  emit('update:modelValue', value);
}

function handleBlur() {
  emit('blur');
}
</script>

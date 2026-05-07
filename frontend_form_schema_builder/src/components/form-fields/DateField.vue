<template>
  <FormFieldWrapper :schema="schema" :label="schema.label" :description="schema.description" :errors="errors" :hidden="hidden">
    <input
      :type="inputType"
      class="form-input"
      :class="{ error: hasError }"
      :value="modelValue"
      :placeholder="schema.placeholder || ''"
      :disabled="schema.disabled"
      :min="schema.min"
      :max="schema.max"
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
  modelValue: string;
  errors?: string[];
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  hidden: false
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'change', value: string): void;
  (e: 'blur'): void;
}>();

const inputType = computed(() => {
  return props.schema.type === 'datetime' ? 'datetime-local' : 'date';
});

const hasError = computed(() => props.errors && props.errors.length > 0);

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
}

function handleBlur() {
  emit('blur');
}
</script>

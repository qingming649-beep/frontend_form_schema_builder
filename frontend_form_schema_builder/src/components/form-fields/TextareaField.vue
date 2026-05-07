<template>
  <FormFieldWrapper :schema="schema" :label="schema.label" :description="schema.description" :errors="errors" :hidden="hidden">
    <div class="form-textarea-wrapper">
      <textarea
        class="form-textarea"
        :class="{ error: hasError }"
        :value="modelValue"
        :placeholder="schema.placeholder || ''"
        :disabled="schema.disabled"
        :maxlength="schema.maxLength"
        @input="handleInput"
        @blur="handleBlur"
      ></textarea>
      <span v-if="schema.maxLength" class="form-textarea-counter">
        {{ currentLength }}/{{ schema.maxLength }}
      </span>
    </div>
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

const currentLength = computed(() => (props.modelValue || '').length);
const hasError = computed(() => props.errors && props.errors.length > 0);

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}

function handleBlur() {
  emit('blur');
}
</script>

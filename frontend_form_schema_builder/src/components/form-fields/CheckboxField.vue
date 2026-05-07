<template>
  <FormFieldWrapper :schema="schema" :label="schema.label" :description="schema.description" :errors="errors" :hidden="hidden">
    <div class="form-checkbox-group">
      <label
        v-for="option in schema.options"
        :key="option.value"
        class="form-checkbox-item"
      >
        <input
          type="checkbox"
          :value="option.value"
          v-model="internalValue"
          :disabled="schema.disabled || option.disabled"
          @change="handleChange"
        />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </FormFieldWrapper>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';
import type { FieldSchema } from '@/types/form-schema';
import FormFieldWrapper from './FormFieldWrapper.vue';

interface Props {
  schema: FieldSchema;
  modelValue: (string | number)[];
  errors?: string[];
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => [],
  hidden: false
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: (string | number)[]): void;
  (e: 'change', value: (string | number)[]): void;
}>();

const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

const hasError = computed(() => props.errors && props.errors.length > 0);

function handleChange() {
  emit('change', props.modelValue);
}

watch(
  () => props.modelValue,
  (newVal) => {
    emit('change', newVal);
  }
);
</script>

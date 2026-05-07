<template>
  <div class="form-group" :class="{ 'form-conditional-hidden': hidden }">
    <label v-if="label" class="form-label" :class="{ required: isRequired }">
      {{ label }}
    </label>
    <p v-if="description" class="form-description">{{ description }}</p>
    <slot></slot>
    <p v-if="errors && errors.length > 0" class="form-error">
      {{ errors[0] }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { FieldSchema } from '@/types/form-schema';

interface Props {
  schema?: FieldSchema;
  label?: string;
  description?: string;
  errors?: string[];
  hidden?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  hidden: false
});

const isRequired = computed(() => {
  if (props.schema?.required) return true;
  if (props.schema?.rules?.some(r => r.required)) return true;
  return false;
});
</script>

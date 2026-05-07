<template>
  <div id="app">
    <h1 class="app-title">动态表单 Schema 构建器</h1>
    
    <div class="app-toolbar">
      <select v-model="selectedSchemaName" class="schema-select" @change="loadSchema">
        <option value="userForm">用户信息登记表</option>
        <option value="contactForm">联系我们</option>
        <option value="productOrder">产品订单</option>
        <option value="custom">自定义 Schema</option>
      </select>
      <button v-if="selectedSchemaName === 'custom'" class="form-btn form-btn-primary" @click="applySchema">
        应用 Schema
      </button>
    </div>

    <div class="preview-section">
      <div class="schema-editor">
        <div class="schema-editor-header">
          Schema 编辑器
        </div>
        <textarea
          v-model="schemaText"
          placeholder="在此输入 JSON Schema..."
          @input="handleSchemaInput"
        ></textarea>
        <div v-if="schemaError" class="schema-error">
          {{ schemaError }}
        </div>
      </div>
      
      <div>
        <FormRenderer
          v-if="currentSchema"
          :schema="currentSchema"
          v-model="formValues"
          @submit="handleSubmit"
          @change="handleFieldChange"
          ref="formRef"
        />
        
        <div v-if="formValues && Object.keys(formValues).length > 0" class="form-container">
          <h3 class="form-title">表单数据预览</h3>
          <pre class="form-data-preview">{{ JSON.stringify(formValues, null, 2) }}</pre>
        </div>
      </div>
    </div>

    <div v-if="submitResult" class="form-container submit-result">
      <h3 class="form-title">提交结果</h3>
      <pre>{{ JSON.stringify(submitResult, null, 2) }}</pre>
      <button class="form-btn" @click="submitResult = null">关闭</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import type { FormSchema, FormValues } from '@/types/form-schema';
import { userFormSchema, simpleContactSchema, productOrderSchema } from '@/data/example-schemas';
import FormRenderer from '@/components/FormRenderer.vue';

const selectedSchemaName = ref('userForm');
const schemaText = ref('');
const schemaError = ref('');
const currentSchema = ref<FormSchema | null>(null);
const formValues = ref<FormValues>({});
const submitResult = ref<FormValues | null>(null);
const formRef = ref<InstanceType<typeof FormRenderer> | null>(null);

const schemaMap = computed(() => ({
  userForm: userFormSchema,
  contactForm: simpleContactSchema,
  productOrder: productOrderSchema
}));

function loadSchema() {
  if (selectedSchemaName.value === 'custom') {
    schemaText.value = JSON.stringify(userFormSchema, null, 2);
    currentSchema.value = userFormSchema;
  } else {
    const schema = schemaMap.value[selectedSchemaName.value as keyof typeof schemaMap.value];
    if (schema) {
      currentSchema.value = schema;
      schemaText.value = JSON.stringify(schema, null, 2);
    }
  }
  formValues.value = {};
  submitResult.value = null;
  schemaError.value = '';
}

function handleSchemaInput() {
  try {
    JSON.parse(schemaText.value);
    schemaError.value = '';
  } catch (e: any) {
    schemaError.value = `JSON 格式错误: ${e.message}`;
  }
}

function applySchema() {
  try {
    const parsed = JSON.parse(schemaText.value);
    if (parsed.fields && Array.isArray(parsed.fields)) {
      currentSchema.value = parsed;
      schemaError.value = '';
      formValues.value = {};
      submitResult.value = null;
    } else {
      schemaError.value = 'Schema 格式无效：缺少 fields 数组';
    }
  } catch (e: any) {
    schemaError.value = `JSON 解析错误: ${e.message}`;
  }
}

function handleSubmit(values: FormValues) {
  submitResult.value = {
    timestamp: new Date().toISOString(),
    status: 'success',
    data: values
  };
}

function handleFieldChange(field: string, value: any) {
  console.log(`Field changed: ${field} =`, value);
}

loadSchema();
</script>

<style>
.app-title {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 24px;
  color: #1a1a1a;
}

.app-toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  align-items: center;
}

.schema-select {
  padding: 10px 16px;
  font-size: 14px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  min-width: 200px;
}

.schema-select:focus {
  border-color: #409eff;
  outline: none;
}

.form-data-preview {
  background: #f5f7fa;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 16px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  max-height: 400px;
  overflow-y: auto;
}

.submit-result {
  margin-top: 20px;
}

.submit-result pre {
  background: #f0f9eb;
  border: 1px solid #67c23a;
  border-radius: 4px;
  padding: 16px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 12px;
  overflow-x: auto;
}

.form-description {
  font-size: 12px;
  color: #909399;
  margin-bottom: 6px;
}

.preview-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 992px) {
  .preview-section {
    grid-template-columns: 1fr;
  }
}
</style>

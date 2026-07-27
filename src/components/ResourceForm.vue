<template>
  <a-form
    :model="formData"
    :rules="formRules"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    @finish="handleSubmit"
  >
    <a-form-item
      v-for="field in fields"
      :key="field.name"
      :name="field.name"
      :label="field.label"
    >
      <!-- text -->
      <a-input
        v-if="field.type === 'text'"
        v-model:value="formData[field.name]"
        :placeholder="`Ingrese ${field.label.toLowerCase()}`"
      />

      <!-- number -->
      <a-input-number
        v-else-if="field.type === 'number'"
        v-model:value="formData[field.name]"
        :placeholder="`Ingrese ${field.label.toLowerCase()}`"
        style="width: 100%"
      />

      <!-- select -->
      <a-select
        v-else-if="field.type === 'select'"
        v-model:value="formData[field.name]"
        :placeholder="`Seleccione ${field.label.toLowerCase()}`"
        :allow-clear="!field.required"
        style="width: 100%"
      >
        <a-select-option
          v-for="opt in field.options ?? []"
          :key="String(opt.value)"
          :value="opt.value"
        >
          {{ opt.label }}
        </a-select-option>
      </a-select>

      <!-- switch -->
      <a-switch
        v-else-if="field.type === 'switch'"
        v-model:checked="formData[field.name]"
        :checked-value="1"
        :un-checked-value="0"
      />

      <!-- password -->
      <a-input-password
        v-else-if="field.type === 'password'"
        v-model:value="formData[field.name]"
        :placeholder="`Ingrese ${field.label.toLowerCase()}`"
      />
    </a-form-item>

    <a-form-item :wrapper-col="{ offset: 6, span: 14 }">
      <a-space>
        <a-button type="primary" html-type="submit" :loading="saving">
          {{ isEdit ? 'Actualizar' : 'Crear' }}
        </a-button>
        <a-button @click="$emit('cancel')">
          Cancelar
        </a-button>
      </a-space>
    </a-form-item>
  </a-form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'switch' | 'password';
  required?: boolean;
  options?: { label: string; value: any }[];
  rules?: any[];
}

interface ResourceFormProps {
  fields: FormField[];
  initialValues?: Record<string, any>;
  loading?: boolean;
  saving?: boolean;
  isEdit?: boolean;
}

const props = withDefaults(defineProps<ResourceFormProps>(), {
  initialValues: () => ({}),
  loading: false,
  saving: false,
  isEdit: false,
});

const emit = defineEmits<{
  (e: 'submit', values: Record<string, any>): void;
  (e: 'cancel'): void;
}>();

// ── Form data ──

const formData = reactive<Record<string, any>>({});
const formRules = reactive<Record<string, any[]>>({});

function buildInitialData() {
  const data: Record<string, any> = {};
  const rules: Record<string, any[]> = {};

  for (const field of props.fields) {
    // Set initial value
    if (field.name in props.initialValues) {
      data[field.name] = props.initialValues[field.name];
    } else if (field.type === 'switch') {
      data[field.name] = 0;
    } else if (field.type === 'number') {
      data[field.name] = undefined;
    } else {
      data[field.name] = '';
    }

    // Build validation rules
    const fieldRules: any[] = [...(field.rules ?? [])];

    if (field.required) {
      const existingRequired = fieldRules.some((r) => r.required === true);
      if (!existingRequired) {
        fieldRules.unshift({
          required: true,
          message: `${field.label} es requerido`,
        });
      }
    }

    if (fieldRules.length > 0) {
      rules[field.name] = fieldRules;
    }
  }

  // Assign data to formData
  Object.assign(formData, data);

  // Assign rules
  Object.keys(rules).forEach((key) => {
    formRules[key] = rules[key];
  });
  // Clear removed keys
  Object.keys(formRules).forEach((key) => {
    if (!(key in rules)) delete formRules[key];
  });
}

// Rebuild when fields or initialValues change
watch(
  () => [props.fields, props.initialValues],
  () => buildInitialData(),
  { deep: true, immediate: true },
);

function handleSubmit() {
  emit('submit', { ...formData });
}
</script>

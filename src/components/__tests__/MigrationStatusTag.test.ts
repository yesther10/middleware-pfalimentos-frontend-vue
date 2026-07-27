import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import MigrationStatusTag, {
  MIGRATION_STATUS_FILTER_OPTIONS,
} from '../MigrationStatusTag.vue';

// Stub Ant Design's <a-tag> to avoid needing Ant Design in test rendering
const TagStub = {
  name: 'ATag',
  template: '<span :color="$attrs.color"><slot /></span>',
};

describe('MigrationStatusTag', () => {
  it('should render "Migrado" with green tag for value 0', () => {
    const wrapper = mount(MigrationStatusTag, {
      props: { value: 0 },
      global: { stubs: { Tag: TagStub } },
    });
    expect(wrapper.text()).toContain('Migrado');
  });

  it('should render "Nuevo" with blue tag for value 1', () => {
    const wrapper = mount(MigrationStatusTag, {
      props: { value: 1 },
      global: { stubs: { Tag: TagStub } },
    });
    expect(wrapper.text()).toContain('Nuevo');
  });

  it('should render "Actualizado" with orange tag for value 2', () => {
    const wrapper = mount(MigrationStatusTag, {
      props: { value: 2 },
      global: { stubs: { Tag: TagStub } },
    });
    expect(wrapper.text()).toContain('Actualizado');
  });

  it('should render "Desconocido" with gray tag for invalid value', () => {
    const wrapper = mount(MigrationStatusTag, {
      props: { value: 999 },
      global: { stubs: { Tag: TagStub } },
    });
    expect(wrapper.text()).toContain('Desconocido');
  });

  it('should export MIGRATION_STATUS_FILTER_OPTIONS with 6 entries', () => {
    expect(MIGRATION_STATUS_FILTER_OPTIONS).toHaveLength(6);
    expect(MIGRATION_STATUS_FILTER_OPTIONS).toEqual([
      { label: 'Migrado', value: 0 },
      { label: 'Nuevo', value: 1 },
      { label: 'Actualizado', value: 2 },
      { label: 'Movido', value: 3 },
      { label: 'Destruir', value: 4 },
      { label: 'Destruido', value: 5 },
    ]);
  });
});

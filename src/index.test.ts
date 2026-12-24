import { LitElement } from 'lit';
import { expect, test } from 'vitest';
import * as library from './index.js';
import { OmiChip as Chip } from './components/Chip/index.js';

const { defineElements, elementNames, OmiChip } = library;
const components = Object.values(library).filter(value => typeof value === 'function' && value.prototype instanceof LitElement) as Array<new () => LitElement>;

test('the shared entry exposes the same Lit class as the individual entry', () => {
  expect(Chip).toBe(OmiChip);
  for (const component of components) {
    expect(component.prototype).toBeInstanceOf(LitElement);
  }
  expect(elementNames).toHaveLength(components.length);
  for (const tag of elementNames) {
    const name = 'Omi' + tag.slice(4).split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('');
    expect(library[name as keyof typeof library]).toBeTypeOf('function');
  }
});

test('registration and component construction are safe in Node', () => {
  expect(globalThis.window).toBeUndefined();
  expect(defineElements()).toBe(false);
  for (const component of components) {
    expect(new component()).toBeInstanceOf(component);
  }
});

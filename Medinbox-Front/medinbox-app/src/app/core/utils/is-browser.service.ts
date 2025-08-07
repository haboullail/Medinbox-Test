import { Injectable } from '@angular/core';

export function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

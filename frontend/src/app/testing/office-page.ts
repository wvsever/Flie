import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import type { Type } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from './settle';

export const API = '/api/v1';

export interface OfficePage<T> {
  readonly http: HttpTestingController;
  readonly fixture: ComponentFixture<T>;
  readonly root: HTMLElement;
  /** The text of the page, or of the first element that matches. */
  readonly text: (within?: string) => string;
  /** The first button whose name starts with this. */
  readonly button: (name: string) => HTMLButtonElement;
  readonly click: (name: string) => void;
  readonly fill: (id: string, value: string, event?: string) => void;
  readonly answer: (path: string, body: object) => Promise<void>;
}

/** Opens a page and answers its first readings, in the order it makes them. */
export async function render<T>(
  page: Type<T>,
  ...answers: readonly (readonly [string, object])[]
): Promise<OfficePage<T>> {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(page);
  fixture.detectChanges();
  const answer = async (path: string, body: object): Promise<void> => {
    http.expectOne({ method: 'GET', url: `${API}${path}` }).flush(body);
    await settle(fixture);
  };
  await settle(fixture);
  for (const [path, body] of answers) await answer(path, body);
  const root = fixture.nativeElement as HTMLElement;
  const text = (within = ''): string =>
    ((within === '' ? root : root.querySelector(within))?.textContent ?? '').replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement => {
    const found = [...root.querySelectorAll('button')].find((known) =>
      (known.getAttribute('aria-label') ?? known.textContent).trim().startsWith(name),
    );
    if (found === undefined) throw new Error(name);
    return found;
  };
  const click = (name: string): void => {
    button(name).click();
    fixture.detectChanges();
  };
  const fill = (id: string, value: string, event = 'input'): void => {
    const input = root.querySelector<HTMLInputElement>(id);
    if (input === null) throw new Error(id);
    input.value = value;
    input.dispatchEvent(new Event(event));
    fixture.detectChanges();
  };
  return { http, fixture, root, text, button, click, fill, answer };
}

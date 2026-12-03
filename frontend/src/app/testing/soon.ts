import type { HttpTestingController, TestRequest } from '@angular/common/http/testing';

/** Waits for a request that is sent only after earlier work (an answer, a lazy import) is done. */
export async function soon(http: HttpTestingController, url: string): Promise<TestRequest> {
  for (let round = 0; round < 50; round += 1) {
    const [request] = http.match(url);
    if (request !== undefined) return request;
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  return http.expectOne(url);
}

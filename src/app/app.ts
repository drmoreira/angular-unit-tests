import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ChildA } from './child-a/child-a';
import { ChildB } from './child-b/child-b';

@Component({
  selector: 'app-root',
  imports: [ChildA, ChildB],
  template: `
    <app-child-a [name]="mockDataChildA.name" [age]="mockDataChildA.age" [job]="mockDataChildA.job" />
    <hr />
    <app-child-b />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  mockDataChildA = {
    name: 'John',
    age: 30,
    job: 'Developer',
  };
}

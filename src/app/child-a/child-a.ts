import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-child-a',
  template: `
    <p>
      <b>Name: </b>
      <span data-testid="name">{{ name() }}</span>
    </p>
    <p>
      <b>Age: </b>
      <span data-testid="age">{{ age() }}{{ ageSuffix() }}</span>
    </p>
    <p>
      <b>Job: </b>
      <span data-testid="job">{{ job() }}</span>
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChildA {
  readonly name = input.required<string>();
  readonly job = input<string | undefined>(undefined);
  readonly age = input.required<number>();

  readonly ageSuffix = computed(() => (this.age() >= 50 ? '🧓' : '🧒'));

  constructor() {
    console.log('ChildA created');
  }
}

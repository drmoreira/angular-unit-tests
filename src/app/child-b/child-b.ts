import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { TranslatePipe } from '@ngx-translate/core';

import { ChildBApi } from './services/child-b-api';
import { RequestStateEnum } from '../shared/enums/request-state-enum';

@Component({
  selector: 'app-child-b',
  template: `
    @switch (commitsList().state) {
      @case (state.PENDING) {
        <p data-testid="loading">LOADING...</p>
      }
      @case (state.SUCCESS) {
        @for (commit of commitsList().data; track commit.id) {
          <p>
            <span data-testid="commit-id">{{ commit.id }}</span> |
            <span data-testid="commit-message">{{ commit.message }}</span> |
            <span data-testid="commit-author">{{ commit.author }}</span>
          </p>
        }
      }
      @default {
        <p data-testid="error">{{ 'error' | translate }}</p>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe]
})
export class ChildB {
  private readonly childBApi = inject(ChildBApi);
  protected readonly state = RequestStateEnum;

  commitsList = toSignal(this.childBApi.getCommits(), {
    initialValue: { data: [], state: RequestStateEnum.PENDING },
  });

  constructor() {
    console.log('ChildB created');
  }
}

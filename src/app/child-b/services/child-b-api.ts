import { Injectable } from '@angular/core';

import { Observable, delay, of } from 'rxjs';

import { Commit } from '../../shared/models/commit-model';
import { Request } from '../../shared/models/request-model';
import { RequestStateEnum } from '../../shared/enums/request-state-enum';

@Injectable({
  providedIn: 'root',
})
export class ChildBApi {
  private readonly mockData: Request<Commit[]> = {
    data: [
      { id: '1', message: 'Initial commit ', author: 'darthvader' },
      { id: '2', message: 'Did something  ', author: 'yoda' },
      { id: '3', message: 'Something new  ', author: 'skywalker' },
      { id: '4', message: 'Broke something', author: 'hanssolo' },
    ],
    state: RequestStateEnum.SUCCESS,
  };

  constructor() {
    console.log('ChildBApi created');
  }

  getCommits(): Observable<Request<Commit[]>> {
    return of(this.mockData).pipe(delay(3000));
  }
}

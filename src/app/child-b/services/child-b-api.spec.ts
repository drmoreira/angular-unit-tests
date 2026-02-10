import { TestBed } from '@angular/core/testing';

import { ChildBApi } from './child-b-api';
import { Request } from '../../shared/models/request-model';
import { Commit } from '../../shared/models/commit-model';
import { RequestStateEnum } from '../../shared/enums/request-state-enum';

xdescribe('ChildBApi', () => {
  let service: ChildBApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChildBApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get the commits correctly', (done) => {
    const expectedResponse: Request<Commit[]> = {
      data: [
        { id: '1', message: 'Initial commit ', author: 'darthvader' },
        { id: '2', message: 'Did something  ', author: 'yoda' },
        { id: '3', message: 'Something new  ', author: 'skywalker' },
        { id: '4', message: 'Broke something', author: 'hanssolo' },
      ],
      state: RequestStateEnum.SUCCESS,
    };

    service.getCommits().subscribe((response) => {
      expect(response).toEqual(expectedResponse);
      done();
    });
  });
});

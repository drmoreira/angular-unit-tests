import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { of } from 'rxjs';

import { ChildB } from './child-b';
import { ChildBApi } from './services/child-b-api';
import { RequestStateEnum } from '../shared/enums/request-state-enum';
import { byTestId, provideMockTranslateService } from '../shared/utils/test-util';

xdescribe('ChildB', () => {
  let component: ChildB;
  let fixture: ComponentFixture<ChildB>;
  let element: DebugElement;

  const mockChildBApi = {
    getCommits: jest.fn(),
  };

  const createComponent = (): void => {
    fixture = TestBed.createComponent(ChildB);
    component = fixture.componentInstance;
    element = fixture.debugElement;
    fixture.detectChanges();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ChildB],
      providers: [
        {
          provide: ChildBApi,
          useValue: mockChildBApi,
        },
        provideMockTranslateService()
      ],
    });

    mockChildBApi.getCommits.mockReturnValue(of({ data: [], state: RequestStateEnum.PENDING }));

    createComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the loading state while the commits are loading', () => {
    mockChildBApi.getCommits.mockReturnValue(of({ data: [], state: RequestStateEnum.PENDING }));
    createComponent();

    const loading = element.query(byTestId('loading'));
    expect(loading).toBeTruthy();
  });

  it('should show the commits list if the commits are loaded successfully', () => {
    const mockCommit = { id: '1', message: 'First commit', author: 'johndoe' };

    mockChildBApi.getCommits.mockReturnValue(of({ data: [mockCommit], state: RequestStateEnum.SUCCESS }));
    createComponent();

    const message = element.query(byTestId('commit-message')).nativeElement as HTMLSpanElement;
    expect(message.textContent).toMatch(mockCommit.message);

    const author = element.query(byTestId('commit-author')).nativeElement as HTMLSpanElement;
    expect(author.textContent).toMatch(mockCommit.author);
  });

  it('should show the error state if fetching the commits throws an error', () => {
    mockChildBApi.getCommits.mockReturnValue(of({ data: [], state: RequestStateEnum.ERROR }));
    createComponent();

    const error = element.query(byTestId('error'));
    expect(error).toBeTruthy();
  });

  it('should show the correct error message if fetching the commits throws an error', () => {
    mockChildBApi.getCommits.mockReturnValue(of({ data: [], state: RequestStateEnum.ERROR }));
    createComponent();

    const error = element.query(byTestId('error')).nativeElement as HTMLParagraphElement;
    expect(error.textContent).toMatch('ERROR!');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';

import { ChildA } from './child-a';
import { byTestId } from '../shared/utils/test-util';

xdescribe('ChildA', () => {
  let component: ChildA;
  let fixture: ComponentFixture<ChildA>;
  let element: DebugElement;

  const mockName = 'John';
  const mockAge = 20;
  const mockJob = 'FE Developer';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ChildA],
    }).overrideComponent(ChildA, {
      set: {
        imports: [],
        schemas: [NO_ERRORS_SCHEMA],
      },
    });

    fixture = TestBed.createComponent(ChildA);
    component = fixture.componentInstance;
    element = fixture.debugElement;

    fixture.componentRef.setInput('name', mockName);
    fixture.componentRef.setInput('age', mockAge);
    fixture.componentRef.setInput('job', mockJob);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the name correctly', () => {
    const name = element.query(byTestId('name')).nativeElement as HTMLParagraphElement;

    expect(name.textContent).toMatch(mockName);
  });

  it.each([
    [18, '18🧒'],
    [50, '50🧓'],
    [51, '51🧓'],
  ])("should show the age correctly if age is '%s'", (value: number, expected: string) => {
    fixture.componentRef.setInput('age', value);
    fixture.detectChanges();

    const age = element.query(byTestId('age')).nativeElement as HTMLParagraphElement;

    expect(age.textContent).toMatch(expected);
  });

  it('should show the job correctly', () => {
    fixture.componentRef.setInput('job', mockJob);
    fixture.detectChanges();

    const job = element.query(byTestId('job')).nativeElement as HTMLParagraphElement;

    expect(job.textContent).toMatch(mockJob);
  });
});

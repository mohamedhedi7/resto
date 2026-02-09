import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyResevationsComponent } from './my-resevations.component';

describe('MyResevationsComponent', () => {
  let component: MyResevationsComponent;
  let fixture: ComponentFixture<MyResevationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyResevationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyResevationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

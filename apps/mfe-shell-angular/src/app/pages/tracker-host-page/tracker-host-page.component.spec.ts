import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { TrackerHostPageComponent } from "./tracker-host-page.component";

describe("TrackerHostPageComponent", () => {
  let component: TrackerHostPageComponent;
  let fixture: ComponentFixture<TrackerHostPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackerHostPageComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackerHostPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApiClientGraphqlSharedSdkComponent } from './api-client-graphql-shared-sdk.component';

describe('ApiClientGraphqlSharedSdkComponent', () => {
    let component: ApiClientGraphqlSharedSdkComponent;
    let fixture: ComponentFixture<ApiClientGraphqlSharedSdkComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ApiClientGraphqlSharedSdkComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(ApiClientGraphqlSharedSdkComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});

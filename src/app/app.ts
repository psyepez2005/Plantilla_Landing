import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { environment } from '../environments/environment';
import { LandingConfigService } from './core/services/landing-config.service';
import { ThemeService } from './core/services/theme.service';
import { ViewService } from './core/services/view.service';
import { LandingPage } from './features/landing/landing.page';
import { ServicesListPage } from './features/services-list/services-list.page';

@Component({
  selector: 'app-root',
  imports: [LandingPage, ServicesListPage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (configService.config(); as config) {
      @let services = config.sections.services;
      @if (view.current() === 'services' && services.enabled && services.data.seeAll; as seeAll) {
        <app-services-list-page [config]="config" [seeAll]="seeAll" />
      } @else {
        <app-landing-page [config]="config" />
      }
    } @else if (configService.error()) {
      <div class="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center" role="alert">
        <p class="text-muted">{{ messages.error }}</p>
        <button
          type="button"
          class="text-label-button rounded-sm bg-primary px-6 py-3 text-on-dark"
          (click)="configService.reload()"
        >
          {{ messages.retry }}
        </button>
      </div>
    } @else {
      <div class="flex min-h-screen items-center justify-center" role="status">
        <span class="size-10 animate-spin rounded-full border-4 border-line border-t-primary" aria-hidden="true"></span>
        <span class="sr-only">{{ messages.loading }}</span>
      </div>
    }
  `,
})
export class App {
  protected readonly configService = inject(LandingConfigService);
  protected readonly messages = environment.bootMessages;
  protected readonly view = inject(ViewService);

  constructor() {
    inject(ThemeService);
  }
}

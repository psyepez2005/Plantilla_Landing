import { httpResource } from '@angular/common/http';
import { Injectable, computed } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LandingConfig } from '../models/landing-config.model';
import { mapLandingConfig } from './landing-config.mapper';

/**
 * Único lugar donde se carga la configuración.
 * Para usar el backend basta con cambiar la dirección en environment.ts. Si hace falta, se adapta también el mapper.
 */
@Injectable({ providedIn: 'root' })
export class LandingConfigService {
  private readonly resource = httpResource<LandingConfig>(() => environment.landingConfigUrl, {
    parse: mapLandingConfig,
  });

  readonly config = computed<LandingConfig | undefined>(() =>
    this.resource.hasValue() ? this.resource.value() : undefined,
  );
  readonly isLoading = this.resource.isLoading;
  readonly error = computed(() => this.resource.error());

  reload(): void {
    this.resource.reload();
  }
}

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SectionLayout, TeamData } from '../../../../core/models/landing-config.model';
import { AppImage } from '../../../../shared/ui/app-image/app-image';
import { Reveal, RevealItems } from '../../../../shared/ui/reveal/reveal';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

/**
 * Equipo.
 * v1: fotos grandes verticales.
 * v2: tarjetas centradas con foto circular.
 * v3: foto circular pequeña con el texto al lado.
 */
@Component({
  selector: 'app-team-section',
  imports: [AppImage, Reveal, RevealItems, SectionTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let titleId = anchorId() + '-title';
    @let members = data().members;
    <section [id]="anchorId()" class="bg-surface py-14 md:py-20" [attr.aria-labelledby]="titleId">
      <div class="container-lp flex flex-col gap-8 md:gap-12">
        <app-section-title appReveal [eyebrow]="data().eyebrow" [title]="data().title" [headingId]="titleId" align="center-md" />

        @switch (layout()) {
          @case ('v1') {
            <ul
              appRevealItems="1"
              class="-mx-5 flex snap-x snap-mandatory scroll-px-5 md:scroll-px-0 gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:gap-10"
            >
              @for (member of members; track $index) {
                <li class="group flex w-[72%] shrink-0 snap-start flex-col sm:w-[45%] md:w-auto">
                  <app-image class="lp-hover-zoom aspect-[373/426] w-full rounded-lg" [src]="member.photo.url" [alt]="member.photo.alt" />
                  <div class="flex flex-col gap-1 py-4">
                    <h3 class="text-lg leading-[26px] font-semibold text-body transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary">{{ member.name }}</h3>
                    <p class="text-sm leading-[22px] text-accent">{{ member.role }}</p>
                  </div>
                </li>
              }
            </ul>
          }
          @case ('v2') {
            <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10" appRevealItems="1">
              @for (member of members; track $index) {
                <li class="group flex flex-col items-center gap-3 rounded-lg border border-line bg-surface px-8 py-10 text-center">
                  <app-image class="lp-hover-zoom size-[150px] rounded-full md:size-[182px]" [src]="member.photo.url" [alt]="member.photo.alt" />
                  <h3 class="text-lg leading-[26px] font-semibold text-ink transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary">{{ member.name }}</h3>
                  <p class="text-sm leading-[22px] text-primary">{{ member.role }}</p>
                </li>
              }
            </ul>
          }
          @case ('v3') {
            <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10" appRevealItems="1">
              @for (member of members; track $index) {
                <li class="group flex items-center gap-6">
                  <app-image class="lp-hover-zoom size-20 shrink-0 rounded-full md:size-[104px]" [src]="member.photo.url" [alt]="member.photo.alt" />
                  <div class="flex min-w-0 flex-col gap-1">
                    <h3 class="text-lg leading-[26px] font-semibold text-ink uppercase transition-colors duration-(--lp-motion-hover-duration) ease-out group-hover:text-primary">{{ member.name }}</h3>
                    <p class="text-sm leading-[22px] text-muted">{{ member.role }}</p>
                  </div>
                </li>
              }
            </ul>
          }
        }
      </div>
    </section>
  `,
})
export class TeamSection {
  readonly data = input.required<TeamData>();
  readonly layout = input.required<SectionLayout<'team'>>();
  readonly anchorId = input.required<string>();
}

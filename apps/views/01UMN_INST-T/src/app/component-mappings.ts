import { selectorComponentMap as baseSelectorComponentMap } from '@umn-nde/base-view';
import { TwinCitiesProblemReportLinkComponent } from './tc-problem-report-link.component';
import {
  IllRequestsComponent,
  DigitalDeliveryComponent,
} from '@umn-nde/illiad';
import { FooterComponent } from './footer/footer.component';
import { AboutFinesFeesLinkComponent } from './about-fines-fees-link/about-fines-fees-link.component';

/**
 * Map custom components to Primo NDE components here.
 *
 * *IMPORTANT NOTE*
 * Webpack dynamically injects this module when the vendor AppModule imports:
 * `{selectorComponentMap} from "./custom1-module/customComponentMappings";`
 */
export const selectorComponentMap: typeof baseSelectorComponentMap = new Map([
  ...baseSelectorComponentMap,
  ['nde-requests-overview-after', IllRequestsComponent],
  ['nde-loans-overview-after', DigitalDeliveryComponent],
  ['nde-view-it-after', TwinCitiesProblemReportLinkComponent],
  ['nde-footer-after', FooterComponent],
  ['nde-fines-overview-bottom', AboutFinesFeesLinkComponent],
]);

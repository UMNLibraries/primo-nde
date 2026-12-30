import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './about-fines-fees-link.component.html',
  styleUrl: './about-fines-fees-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutFinesFeesLinkComponent {}

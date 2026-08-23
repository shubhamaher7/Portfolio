import { Component, input } from '@angular/core';
import { SkillItem } from '../../../core/models/portfolio.model';

/**
 * Premium Skill Card component rendering authentic vector SVG logos,
 * skill metadata, level badge, and description.
 */
@Component({
  selector: 'app-skill-card',
  standalone: true,
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.scss',
})
export class SkillCard {
  readonly skill = input.required<SkillItem>();
}

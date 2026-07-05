import { Component, OnDestroy, OnInit } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

import { RevealLayerComponent } from './reveal-layer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RevealLayerComponent, LucideAngularModule],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit, OnDestroy {
  readonly BG_IMAGE_1 =
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85';

  readonly BG_IMAGE_2 =
    'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85';

  readonly SPOTLIGHT_R = 260;

  cursorPos = {
    x: -999,
    y: -999,
  };

  private mouse = {
    x: -999,
    y: -999,
  };

  private smooth = {
    x: -999,
    y: -999,
  };

  private rafRef: number | null = null;

  ngOnInit(): void {
    window.addEventListener('mousemove', this.handleMouseMove);

    const animate = () => {
      this.smooth.x += (this.mouse.x - this.smooth.x) * 0.1;
      this.smooth.y += (this.mouse.y - this.smooth.y) * 0.1;

      this.cursorPos = {
        x: this.smooth.x,
        y: this.smooth.y,
      };

      this.rafRef = requestAnimationFrame(animate);
    };

    this.rafRef = requestAnimationFrame(animate);
  }

  ngOnDestroy(): void {
    window.removeEventListener('mousemove', this.handleMouseMove);

    if (this.rafRef !== null) {
      cancelAnimationFrame(this.rafRef);
    }
  }

  private handleMouseMove = (event: MouseEvent): void => {
    this.mouse = {
      x: event.clientX,
      y: event.clientY,
    };
  };
}

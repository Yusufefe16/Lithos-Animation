import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-reveal-layer',
  standalone: true,
  templateUrl: './reveal-layer.component.html',
})
export class RevealLayerComponent
  implements AfterViewInit, OnChanges, OnDestroy
{
  @Input() image!: string;
  @Input() cursorX = -999;
  @Input() cursorY = -999;

  @ViewChild('maskCanvas')
  maskCanvas!: ElementRef<HTMLCanvasElement>;

  @ViewChild('revealDiv')
  revealDiv!: ElementRef<HTMLDivElement>;

  private readonly SPOTLIGHT_R = 260;

  ngAfterViewInit(): void {
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
    this.drawMask();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['cursorX'] ||
      changes['cursorY'] ||
      changes['image']
    ) {
      queueMicrotask(() => this.drawMask());
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.resizeCanvas);
  }

  private resizeCanvas = (): void => {
    const canvas = this.maskCanvas?.nativeElement;

    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    this.drawMask();
  };

  private drawMask(): void {
    const canvas = this.maskCanvas?.nativeElement;
    const revealDiv = this.revealDiv?.nativeElement;

    if (!canvas || !revealDiv) return;

    const context = canvas.getContext('2d');

    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = context.createRadialGradient(
      this.cursorX,
      this.cursorY,
      0,
      this.cursorX,
      this.cursorY,
      this.SPOTLIGHT_R
    );

    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)');
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)');
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');

    context.fillStyle = gradient;
    context.beginPath();
    context.arc(
      this.cursorX,
      this.cursorY,
      this.SPOTLIGHT_R,
      0,
      Math.PI * 2
    );
    context.fill();

    const maskUrl = `url(${canvas.toDataURL()})`;

    revealDiv.style.maskImage = maskUrl;
    revealDiv.style.webkitMaskImage = maskUrl;
    revealDiv.style.maskSize = '100% 100%';
    revealDiv.style.webkitMaskSize = '100% 100%';
  }
}

// backgroundImage.ts
import { gsap } from "gsap";

export class ImageSlider {
  private container: HTMLElement;
  private imageUrls: string[];
  private slides: HTMLDivElement[] = [];
  private autoplayInterval: number | null = null;
  private currentIndex: number = 0;
  private touchStartX: number = 0;
  private touchEndX: number = 0;
  private autoplayDelay: number;
  private loading = false;

  constructor(imageUrls: string[], autoplayDelay = 5000) {
    if (!imageUrls || imageUrls.length === 0) {
      throw new Error("ImageSlider requires at least one image URL.");
    }
    const el = document.getElementById("background-image");
    if (!el) throw new Error("Element with id 'background-image' not found.");
    this.container = el;
    this.imageUrls = imageUrls;
    this.autoplayDelay = autoplayDelay;
    this.setupSlider();
  }

  private setupSlider(): void {
    // container baseline styles
    Object.assign(this.container.style, {
      position: "relative",
      overflow: "hidden",
      width: "100vw",
      height: "100vh",
      inset: "0",
      backdropFilter: "blur(10px)"
    } as Partial<CSSStyleDeclaration>);

    // create slide elements
    this.createSlides();

    // initial visible slide
    this.showInitialSlide();

    // autoplay
    this.startAutoplay();

    // touch events (passive where safe)
    this.container.addEventListener("touchstart", this.handleTouchStart.bind(this), { passive: true });
    this.container.addEventListener("touchmove", this.handleTouchMove.bind(this), { passive: true });
    this.container.addEventListener("touchend", this.handleTouchEnd.bind(this));
  }

  // Only fetch a slide's image shortly before it is shown.
  private load(index: number): void {
    const i = this.normalizeIndex(index);
    this.slides[i].style.backgroundImage = `url("${this.imageUrls[i]}")`;
  }

  private createSlides(): void {
    this.imageUrls.forEach((_, i) => {
      const slide = document.createElement("div");
      slide.className = "gsap-slide";
      // use cssText to reduce TS style typing friction
      slide.style.cssText = `
        position:absolute;
        top:0;left:0;right:0;bottom:0;
        background-size:cover;
        background-position:center;
        opacity:${i === 0 ? 1 : 0};
        transform:scale(1);
        z-index:${i === 0 ? 2 : 1};
        will-change: opacity, transform;
      `;
      this.container.appendChild(slide);
      this.slides.push(slide);
    });
  }

  private showInitialSlide(): void {
    this.load(0);
    this.load(1);
    this.currentIndex = 0;
    this.slides.forEach((s, i) => {
      s.style.opacity = i === 0 ? "1" : "0";
      s.style.zIndex = i === 0 ? "2" : "1";
      s.style.transform = "scale(1)";
      s.style.left = "0";
      s.style.top = "0";
    });
  }

  private normalizeIndex(index: number): number {
    const n = this.slides.length;
    return ((index % n) + n) % n; // handles negative indices
  }

  private async changeImage(index: number): Promise<void> {
    const toIndex = this.normalizeIndex(index);
    if (this.loading || toIndex === this.currentIndex) return;

    // never fade in an image that has not arrived yet
    this.loading = true;
    this.load(toIndex);
    const img = new Image();
    img.src = this.imageUrls[toIndex];
    await img.decode().catch(() => {});
    this.loading = false;

    const prevSlide = this.slides[this.currentIndex];
    const nextSlide = this.slides[toIndex];
    this.currentIndex = toIndex;
    this.load(toIndex + 1);
    // drop the CSS placeholder once the slides take over
    this.container.style.background = "none";

    gsap.killTweensOf(this.slides);
    this.slides.forEach((s) => (s.style.zIndex = "1"));
    prevSlide.style.zIndex = "2";
    nextSlide.style.zIndex = "3";

    // The new image fades in over the old one, which stays opaque underneath,
    // so the screen never dips towards black halfway through.
    gsap
      .timeline({
        defaults: { duration: 1.6, ease: "sine.inOut" },
        onComplete: () => {
          this.slides.forEach((s) => s !== nextSlide && gsap.set(s, { opacity: 0 }));
        },
      })
      .fromTo(nextSlide, { opacity: 0, scale: 1.04, x: 0 }, { opacity: 1, scale: 1 }, 0)
      .to(prevSlide, { opacity: 1, x: 0, duration: 0.4 }, 0);
  }

  public nextImage(): void {
    this.changeImage(this.currentIndex + 1);
  }

  public prevImage(): void {
    this.changeImage(this.currentIndex - 1);
  }

  private startAutoplay(): void {
    if (this.autoplayInterval !== null) return;
    this.autoplayInterval = window.setInterval(() => {
      this.nextImage();
    }, this.autoplayDelay);
  }

  private stopAutoplay(): void {
    if (this.autoplayInterval !== null) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }

  // ------- touch handling -------
  private handleTouchStart(e: TouchEvent): void {
    this.touchStartX = e.touches[0].clientX;
    this.touchEndX = this.touchStartX;
    this.stopAutoplay();
    this.load(this.currentIndex - 1);
  }

  private handleTouchMove(e: TouchEvent): void {
    this.touchEndX = e.touches[0].clientX;
    const diff = this.touchStartX - this.touchEndX;
    const currentSlide = this.slides[this.currentIndex];
    gsap.to(currentSlide, { x: -diff * 0.3, duration: 0.15, overwrite: true });
  }

  private handleTouchEnd(): void {
    const diff = this.touchStartX - this.touchEndX;
    const threshold = 50;
    const currentSlide = this.slides[this.currentIndex];

    // snap back
    gsap.to(currentSlide, { x: 0, duration: 0.45, ease: "power3.out" });

    if (Math.abs(diff) > threshold) {
      diff > 0 ? this.nextImage() : this.prevImage();
    }

    this.startAutoplay();
  }

  // optionally expose a destroy method
  public destroy(): void {
    this.stopAutoplay();
    this.slides.forEach((s) => s.remove());
    this.slides = [];
    this.container.removeEventListener("touchstart", this.handleTouchStart as any);
    this.container.removeEventListener("touchmove", this.handleTouchMove as any);
    this.container.removeEventListener("touchend", this.handleTouchEnd as any);
  }
}

const imageUrls = [
  "/gallery/monk.webp",
  "/gallery/moon.webp",
  "/gallery/city.webp",
  "/gallery/desert.webp",
  "/gallery/art.webp",
  "/gallery/people.webp",
  "/gallery/architecture.webp",
];

// Runs on first load and after every client-side navigation back to the gallery.
let slider: ImageSlider | undefined;
document.addEventListener("astro:page-load", () => {
  const el = document.getElementById("background-image");
  if (!el || el.querySelector(".gsap-slide")) return;
  slider?.destroy();
  slider = new ImageSlider(imageUrls, 5000);
});

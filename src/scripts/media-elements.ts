/**
 * Custom elements for project media. Usable from Astro templates and from
 * raw HTML inside Markdown content:
 *
 *   <cad-viewer src="/cad/enclosure.stl" height="480"></cad-viewer>
 *   <pdf-embed src="/docs/schematic.pdf" label="Schematic" height="600"></pdf-embed>
 *
 * three.js is imported lazily, only when an STL viewer actually becomes
 * visible, so pages without CAD files stay JavaScript-free apart from the
 * tiny element definitions.
 */

class CadViewer extends HTMLElement {
  private initialized = false;

  connectedCallback() {
    if (this.initialized) return;
    this.initialized = true;

    const src = this.getAttribute('src');
    if (!src) return;

    const height = Number(this.getAttribute('height')) || 420;

    const wrapper = document.createElement('div');
    wrapper.className =
      'relative w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60';

    const canvas = document.createElement('canvas');
    canvas.className = 'block w-full touch-none';
    canvas.style.height = `${height}px`;

    const hint = document.createElement('span');
    hint.className =
      'pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-wider text-zinc-500';
    hint.textContent = 'drag to orbit · scroll to zoom';

    wrapper.append(canvas, hint);
    this.append(wrapper);

    const load = () => {
      this.setupScene(canvas, src, height).catch(() => this.showFallback(src));
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            load();
          }
        },
        { rootMargin: '200px' },
      );
      observer.observe(this);
    } else {
      load();
    }
  }

  private async setupScene(canvas: HTMLCanvasElement, src: string, height: number) {
    const [THREE, { STLLoader }, { OrbitControls }] = await Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/STLLoader.js'),
      import('three/examples/jsm/controls/OrbitControls.js'),
    ]);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const width = canvas.clientWidth || 640;
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 10000);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x3f3f46, 1.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(1, 2, 1.5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xa7f3d0, 1.0);
    rimLight.position.set(-1.5, -1, -1);
    scene.add(rimLight);

    const loader = new STLLoader();
    loader.load(
      src,
      (geometry) => {
        geometry.computeVertexNormals();
        geometry.center();
        geometry.computeBoundingSphere();

        const radius = geometry.boundingSphere?.radius ?? 1;
        const mesh = new THREE.Mesh(
          geometry,
          new THREE.MeshStandardMaterial({ color: 0x34d399, metalness: 0.2, roughness: 0.55 }),
        );
        mesh.add(
          new THREE.LineSegments(
            new THREE.EdgesGeometry(geometry, 25),
            new THREE.LineBasicMaterial({ color: 0x065f46 }),
          ),
        );
        scene.add(mesh);

        camera.position.set(radius * 1.6, radius * 1.2, radius * 1.6);
        camera.near = radius / 100;
        camera.far = radius * 100;
        camera.updateProjectionMatrix();
        controls.target.set(0, 0, 0);
        controls.update();

        const animate = () => {
          requestAnimationFrame(animate);
          controls.update();
          renderer.render(scene, camera);
        };
        animate();
      },
      undefined,
      () => this.showFallback(src),
    );

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = canvas.clientWidth;
      if (!nextWidth) return;
      renderer.setSize(nextWidth, height, false);
      camera.aspect = nextWidth / height;
      camera.updateProjectionMatrix();
    });
    resizeObserver.observe(canvas);
  }

  private showFallback(src: string) {
    this.replaceChildren();
    const link = document.createElement('a');
    link.href = src;
    link.className =
      'flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-6 font-mono text-xs text-emerald-400 hover:underline';
    link.textContent = 'Download 3D model ↓';
    this.append(link);
  }
}

class PdfEmbed extends HTMLElement {
  connectedCallback() {
    const src = this.getAttribute('src');
    if (!src) return;

    const label = this.getAttribute('label') || src.split('/').pop() || 'Document';
    const height = Number(this.getAttribute('height')) || 600;

    const wrapper = document.createElement('figure');
    wrapper.className = 'overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60';

    const frame = document.createElement('iframe');
    frame.src = src;
    frame.title = label;
    frame.loading = 'lazy';
    frame.className = 'block w-full bg-zinc-900';
    frame.style.height = `${height}px`;

    const caption = document.createElement('figcaption');
    caption.className =
      'flex items-center justify-between gap-3 border-t border-zinc-800 px-4 py-2 font-mono text-xs text-zinc-400';

    const title = document.createElement('span');
    title.className = 'truncate';
    title.textContent = label;

    const download = document.createElement('a');
    download.href = src;
    download.download = '';
    download.className = 'shrink-0 text-emerald-400 hover:underline';
    download.textContent = 'Download ↓';

    caption.append(title, download);
    wrapper.append(frame, caption);
    this.append(wrapper);
  }
}

if (!customElements.get('cad-viewer')) customElements.define('cad-viewer', CadViewer);
if (!customElements.get('pdf-embed')) customElements.define('pdf-embed', PdfEmbed);

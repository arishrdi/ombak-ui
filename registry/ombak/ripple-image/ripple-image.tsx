"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type RippleImageProps = {
  /** Image URL. Same origin, or served with CORS headers. */
  src: string;
  /** Alternative text for the image. */
  alt: string;
  /** How strongly the ripples bend the picture. Default 1 */
  strength?: number;
  /** Ripples spread as the cursor moves, not only on click. Default true */
  trail?: boolean;
  className?: string;
};

const MAX = 24;
const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
// Each drop is a ring travelling outward; rings bend the texture lookup and catch a little light.
const FRAG = `precision mediump float;
varying vec2 v;uniform sampler2D img;uniform vec2 cover;uniform vec2 res;uniform float strength;
uniform vec4 drops[${MAX}];uniform float now;
void main(){
  vec2 uv=v;vec2 off=vec2(0.);float light=0.;float aspect=res.x/res.y;
  for(int i=0;i<${MAX};i++){
    vec4 d=drops[i];float age=now-d.z;
    if(d.w<=0.||age<0.||age>3.)continue;
    vec2 dir=(uv-d.xy)*vec2(aspect,1.);float dist=length(dir);
    float front=age*.35;float band=exp(-pow((dist-front)*14.,2.));
    float fade=exp(-age*1.4)*d.w;
    float wave=sin((dist-front)*60.)*band*fade;
    off+=normalize(dir+1e-5)*wave*.012*strength/vec2(aspect,1.);
    light+=wave*.25*strength;
  }
  vec2 t=(uv+off-.5)*cover+.5;
  vec3 col=texture2D(img,vec2(t.x,1.-t.y)).rgb;
  gl_FragColor=vec4(col+light*.35,1.);
}`;

/**
 * A photo you can touch like water: the cursor trails soft ripples across it and a click or tap
 * drops a stone. A small WebGL shader on top of a normal <img>, which stays in place for screen
 * readers, as the fallback without WebGL, and as all reduced-motion users see. It only renders
 * while ripples are moving.
 */
export function RippleImage({ src, alt, strength = 1, trail = true, className }: RippleImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // a fresh canvas per run: cleanup releases the GPU context, and a lost context never draws again
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-300";
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;
    wrap.append(canvas);

    const sh = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.remove();
      return;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const [uCover, uRes, uDrops, uNow] = [u("cover"), u("res"), u("drops"), u("now")];
    gl.uniform1f(u("strength"), strength);

    const drops = new Float32Array(MAX * 4);
    let next = 0;
    let raf = 0;
    let ready = false;
    let lastDrop = 0;
    const t0 = performance.now();
    const now = () => (performance.now() - t0) / 1000;

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(wrap.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(wrap.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // object-fit: cover
      const ia = (img.naturalWidth || 1) / (img.naturalHeight || 1);
      const ca = canvas.width / canvas.height;
      gl.uniform2f(uCover, ca > ia ? 1 : ca / ia, ca > ia ? ia / ca : 1);
      if (ready) draw();
    };
    const draw = () => {
      gl.uniform4fv(uDrops, drops);
      gl.uniform1f(uNow, now());
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const loop = () => {
      draw();
      const live = drops.some((_, i) => i % 4 === 2 && drops[i + 1] > 0 && now() - drops[i] < 3);
      raf = live ? requestAnimationFrame(loop) : 0;
    };
    const drop = (e: PointerEvent, power: number) => {
      if (!ready) return;
      const r = wrap.getBoundingClientRect();
      drops.set([(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, now(), power], (next++ % MAX) * 4);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (!trail || performance.now() - lastDrop < 70) return;
      lastDrop = performance.now();
      drop(e, 0.35);
    };
    const onDown = (e: PointerEvent) => drop(e, 1);

    const load = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      // rasterize first: some formats (SVG) can't be uploaded as a texture directly, and this
      // also renders vector images sharp at the size they're shown
      const ia = (img.naturalWidth || 1) / (img.naturalHeight || 1);
      const tw = Math.min(2048, Math.max(img.naturalWidth, Math.round(wrap.clientWidth * Math.min(window.devicePixelRatio || 1, 2))));
      const raster = document.createElement("canvas");
      raster.width = tw;
      raster.height = Math.max(1, Math.round(tw / ia));
      try {
        raster.getContext("2d")!.drawImage(img, 0, 0, raster.width, raster.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, raster);
      } catch {
        return; // cross-origin image without CORS: keep the plain <img>
      }
      if (gl.getError() !== gl.NO_ERROR) return;
      ready = true;
      fit();
      canvas.style.opacity = "1";
    };
    if (img.complete && img.naturalWidth) load();
    else img.addEventListener("load", load, { once: true });

    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      img.removeEventListener("load", load);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onDown);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [src, strength, trail]);

  return (
    <div ref={wrapRef} className={cn("relative overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} crossOrigin="anonymous" className="size-full object-cover" draggable={false} />
    </div>
  );
}

            import * as THREE from 'three';
            import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
            import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
            import { clone as cloneRig } from 'three/addons/utils/SkeletonUtils.js';

            import { h, render } from 'preact';
            import { useState, useEffect, useRef, useMemo } from 'preact/hooks';
            import htm from 'htm';

            const html = htm.bind(h);

            const MODELS = [
                'gun_eggk47', 'gun_scrambler', 'gun_freeRanger', 'gun_rpegg', 'gun_whipper',
                'gun_crackshot', 'gun_triHard', 'gun_secondary', 'hats', 'grenades', 'melees'
            ];

            const EGG_COLORS = [
                '#ffffff', '#c4e3e8', '#e2bc8b', '#d48e52', '#cb6d4b', '#8d3213', '#5e260f',
                '#e70a0a', '#aa24ce', '#E0219A', '#FFD700', '#33a4ea', '#3e7753', '#59db27'
            ];

            const GUN_PATHS = [
                'm61.7 51.4.4-1.3 22.4-19.7-.2-1.8 14.6-12.7-3.3-3.3-4.3 3.6C86.7 13.9 83 8.7 83 8.7l-1.9 1.7c3.5 4 5.2 7.5 6.1 9.5l-.9.7-6.1-3-3.4 2.8-1.6-1-11.5 9.5.2 2.2-.5.4-3.6-1.1-5.3 4.8-1.3-.8-1.2 1.2 2.6 3.1-28 23.2.4 6.5-2.7 4.5-3.1-.2L7.1 85l10.5 12.1 14.8-23.3 1.3-.5 8.7 24.1 10.8-9.1-6.4-13.9 7.1-6.7-3-5c2.8 2.7 18.2 16.9 38.8 15.6L91 63.1s-17.8 1.3-29.3-11.7zm24.9-36.3c.2-.2.5-.2.8 0l1.6 1.2c.3.2.3.7 0 1l-.6.5c-.3.2-.7.2-.9-.2l-.9-1.7c-.3-.3-.2-.7 0-.8zM45.5 71.6 44 68.2l4.2-2.1-.5-.9-2.7-.7.9-2 1.4-.3 2.9 4.9-4.7 4.5z',
                'M94.5 15.3c-.3-.6-.9-1.5-1.8-2.6-.9-1-1.6-1.8-2.2-2.3-.5-.4-1.1-.4-1.6-.1l-3.7 3-2.2-.6-3.1 2.2.5 2.2L46 44.6c-.2.2-.4.4-.7.6l-2.6-2.5-1.7 1.5 2.5 3c-5.2 6.5-10 17.3-10 17.3l-3.3.2L11.4 83l11.3 12.9L41 67.7l2.8 1.5.6-.2c7.9-2.4 9.5-7.5 9.5-7.7l.2-.7-3.9-5.1 10.5-6.8L85.1 28c.8-.7.9-1.8.3-2.7l-.7-1 9.4-7.5c.5-.3.7-1 .4-1.5zM44.1 66.1l-1.5-.8 2.5-3.8h3l.9-1-2.1-1.5 1.2-1.4 2.7 3.5c-.5 1.1-2.3 3.5-6.7 5z',
                'm76.8 32.6-.1-2.2 22.5-19.3-3.3-3.3-11.4 9.6-4.7-1.3-7.6 6.5-2.2-1-25.7 21.8-3.6-3.5.9-.7 6.5-3.9 2.7.2 1.2-1.1s-1.8-3.4-6.9-8l-1.2 1.3v2.1l-4.6 5.8-8.3 8-3.9 1.7-13.9 11.1-2.9.9s1 2.1 2.4 3.6c2 2 4 3.2 3.7 3l.8-2.6 13.1-11.7 2.5-3.1.2-.2 3.5 3.8-12.4 10.6 1.7 8.9-19 16.5L17 98.2l16.9-17 3.4 7.5 11.3-6.3-5-9.4 9.4-9.8-2.2-3.8 1.5.8 6.6 5.5 8.7-10.8c-7.7-4.6-9.6-8-9.6-8l5.2-2 13.6-12.3zm1.2-12 1.8.6-4.6 4-1-1.1 3.8-3.5zM17.5 89.1l-3.5-5 2.5-2.2 3.8 4.4-2.8 2.8zm8.1-4.2-4.4-7.3L29 71l3.5 7.3-6.9 6.6zm23.9-22.1-7.3 7.6-2.5-4.6 4.9-2.3-.3-2c-1.5.6-2.5-.1-3.2-.7l4.9-3.7.1.1 3.4 5.6z',
                'm78.1 48.5-5.1-.1.1-1.7 6.2-5.1 1.4-3.2.9 1.1 19.2-13.1s-.9-3.1-3.7-7l.2-1.8c.2-1.2-.7-2.3-1.9-2.4l-1.9-.2c-1.7-1.7-3.7-3.4-6.2-5L70.9 26.6l1.3 1.5-1.5.5-5.5-2.6-4.9 4.1.8 4.4-4.7 3.8-4-4.6.1-.1 1.4.3 7.4-6.9.6.7 4.2-3.4-5.3-6.3-4.2 3.4.4.6-7.8 6v1.5l-12.4 8.6 5.4 6.2 5.7-6 3.4 4.7-1.6-.4-3.7 2.8 1 1.3-22.3 19-1.4-.5-3.5 2.8.2 1.3-8.8 5.2-2.2-.3-3.9 3.5s3.4 11.5 14.7 18.2l4.4-3.5.3-2.2 6-7.5.6-.5 1.3.4 3.2-2.8-.1-1.4 2.9-2.5 11.1 11.6 7.1-6.2-10-12.6 9.5-8.2 8.3.2.2.3-2.1 2.1 5.1 6.8 1.8-1.7 5.8 9 6.5-6.1-4.2-10.8 5.2-5.7-4.6-6.1zm-1.4 2.6 2.5 3.6-3.2 3.4-2-2.5 2.5-1.9-.6-.7-3.1-.1.1-1.9 3.8.1zM63.2 31.2l2.4-2 1.4.7-.3.1-3.3 2.6-.2-1.4z',
                'm98 16.8-2.9-3.4c-.4-.4-1.1-.5-1.5-.1L90.4 16c-.3.3-.5.7-.3 1.1l-6.4 5.6-5.4-5.7-2-1-4-3.9-.7.5-.5 1.1-1.7-2.1-1 .8 1.7 2.1-1.2.2-1.8 1.4.2 1.1-1.1.8-1.1-.4-1.7 1.3.2 1.2-.9.9-1.1-.4-1.7 1.4.2 1.2-1 .8-1.2-.4-1.6 1.3.2 1.3-1.1.8-1.3-.4-1.7 1.4v1.3l-2.8-3.5-1.8 1.5 3.7 4.5-.8 1.2 1.8 8.1L7.8 78l16 16.3H26l18.4-16 10.5-.5 9.5-5.5 5.2-7.1v-7.4l9-6.2 2.1 4.1 5.3-4.2v-6.9l-3.7-6.2 3.7-3.2 3.9 4.2 4.1-3.3-4.7-6.1h-4l.8-2.2 7.6-6.6c.3.1.7 0 1-.2l3.2-2.7c.4-.4.5-1.1.1-1.5zM58.6 66.1l-6.2 4.5-6.6-7.3 10.6-9c1.5 1.9 4.6 4.9 4.6 4.9l-2.4 6.9zm-.8-29.5-.6-2.3 14.4-12.1 3 .5-16.8 13.9zM74.4 50l-4.1-3.3-.8-3.3 5.5-4.6 4.4 6.2-5 5z',
                'm97.3 9.6-3.1-3.1-3.6 2-36.2 31.7h-.8l-1.4-1.6 1.4-1.2 4.2-2 3.7-2.8-4.9-5.6-3.6 2.8-3.8 5.3-.4-.5-1.9 1.6.4.5-9.8 8.3-.5-.6-1.9 1.6.5.6-6.6 3.3-1.8 1.8 5.2 5.7 2.1-1.8 4-5.6 1.5 1.8-.5 1.6-1.1-.8-1.6 1.2.6.9-1.9 1.7 2.9 3.2-3.4 6.2-3.9.4-17 14 2.4 2.1-1.5 1.5-2.3-1.9-4.1 3.9 16.6 13.8 3.3-4.2-2.3-1.9 1.2-1.3 1.5 1.3L41 75.4l6 2.4 4-4-5.7-6-.4-2.8 3.3-4.3 2.3 2.4h6.3l3.7-3.2 1-5.7-3.2-3.6 22-19-3.1-4 16.9-14.1 3.2-3.9zM18.1 83.7l3 2.7-1.4 1.3-3.2-2.7 1.6-1.3zm6.2 7.9-2.4-2 1.3-1.3 2.3 2-1.2 1.3zm17.3-42-1-1.1 9.8-8.2 1.1 1.2-9.9 8.1zm17.3 5.6-.4 3.5-2.5 2.4-4.6.3-1.9-2.1.7-.9 1.3 1.4h3.4l.9-.8-2.8-.7-1.4-1.7.2-.3 4.6-4 2.5 2.9z',
                'm94.3 7.4-2.8.5-1 3-12.1 11.8-1.1-.9-5 4.5 3.8 4.1.6 2.9-2 1.4-5.4-6.5-9-1-12 10.3-.5-.5 2-1.7-3.5-4.3-2.1 2-.7-.7-5.1 4.9.7.7-2 1.8 3.1 3.7 2.4-2 .6.6-6.2 5.2 1.8 1.9 7.9-6.8h1l1.1 1.2.2.7-.3.3.3 2.3-2 1.3-1.2-1.1-28.2 21.2 2.2 2.7-12.1 9.4v4.2l9.4 8.6 1.7-.6 6.2 6.1 5.2-4.6.6-14h2.9l1.5-1.4s2.9 3.2 6.7 6.1c3.8 2.9 10.3 8.1 10.3 8.1L58.3 81v-2.4l-2.7-.6s-8-4.8-11.6-9.1l1.1-1.1-1.1-2.6 7.4-6.5L59 70.5l3.4 1.1 9.5-8-5.7-15.9 1.9-1.4 1.5 1.1 2.3-1.8-1-1.9 1-.8 11.7 10.9 2.7-2.5L77.4 38l4.3-3.3-.7-6.2-.8-1.3.3-1.5L95 15.3l2.8-.5.5-2.9-4-4.5zm-37 31.2-4.3.6.8 2.3-1.8.5-1.1-.3-.9-1.3v-.9l11-9.6 2.3 1.5-.4 2.3-3.2-.1.9 2.2-4.2.4.9 2.4zm11.1 23.6-4.6 4.4-4.6-8 .8-2.4.9-.1-.1-1.6-1.7-2.5 4.3-3.8 5 14z'
            ];

            const ITEM_TABS = {
                Primary: 'm48.31 10.74-1.93 1.62a12.45 12.45 0 0 1-3.79-3.42l-.88.75A16.38 16.38 0 0 1 44.45 14l-.39.33L41.32 13l-1.52 1.21-.74-.44-5.23 4.3.12 1-.22.18-1.62-.48-2.39 2.18-.59-.37-.53.54 1.16 1.41L17 33l.2 3-1.2 2-1.39-.08-6.39 5.55L13 49l6.67-10.6.58-.25 3.94 10.91L29.08 45l-2.9-6.32 3.23-3-1.35-2.25c1.25 1.23 8.23 7.67 17.55 7.08l.57-6.88s-8 .58-13.25-5.32l.16-.57 10.15-8.92-.09-.82 6.63-5.72ZM25.62 37.42l-.71-1.56 1.64-.81-.2-.59-2 .14 2.11-1.42 1.34 2.21ZM12.9 20.87a5.82 5.82 0 0 0 1.75 1.31 5.64 5.64 0 0 0 2.15.59h.45a5.82 5.82 0 0 0 2.18-.41 6 6 0 0 0 1.86-1.16 5.85 5.85 0 0 0 1.9-3.92v-.45a6 6 0 0 0-1.58-4 6 6 0 0 0-1.75-1.31 5.87 5.87 0 0 0-2.15-.58h-.45a6 6 0 0 0-2.18.41 6.14 6.14 0 0 0-1.86 1.16 6 6 0 0 0-1.32 1.76 5.78 5.78 0 0 0-.59 2.15v.45a6 6 0 0 0 .42 2.13 6.22 6.22 0 0 0 1.17 1.87Zm2.24-7.79a.76.76 0 0 1 .63-.26h1.55a.83.83 0 0 1 .93.94v6.41a1 1 0 0 1-.26.74.87.87 0 0 1-.67.26 1 1 0 0 1-.7-.26 1 1 0 0 1-.26-.74v-5.61h-.59a.79.79 0 0 1-.63-.26.85.85 0 0 1-.23-.61.87.87 0 0 1 .23-.61Z',
                Secondary: 'm43.75 16.19.79-.58-2.62-3.29-1.87 1.49-1.52-.81L37 14.12l.53 1.72L29 22.65l-1.39.08-6.38 5.1-.78-.65-1.35 1 .47 1-.7.56a.72.72 0 0 0-.17.93l3.16 5.27 2.22.33 4.33 9.48 2.64 1 4.56-4.37.27-2.72-2.37-5.37 5-4.59-2.25-3.3 2.8-2.4-.34-.89 5.61-4.58-.33-.48.63-.48Zm-7.31 13.27-3.57 3.31-.41-.93 1.67-1.66-2.52-1.47 2.36-2 .57.31Zm-14.38-7.83a5.87 5.87 0 0 0 1.31-1.76 5.68 5.68 0 0 0 .63-2.15v-.45a6 6 0 0 0-3.33-5.35 5.87 5.87 0 0 0-2.15-.58h-.45a6 6 0 0 0-4 1.58 6.16 6.16 0 0 0-1.32 1.75 5.68 5.68 0 0 0-.58 2.15v.45a5.91 5.91 0 0 0 1.58 4 6.16 6.16 0 0 0 1.75 1.32 5.83 5.83 0 0 0 2.15.59H18a6 6 0 0 0 2.18-.41 6.15 6.15 0 0 0 1.88-1.14Zm-5.81-.16a1.45 1.45 0 0 1-.84-.22.81.81 0 0 1-.31-.6 1.4 1.4 0 0 1 .44-.93l.77-.81.1-.1.71-.79.35-.39a3.28 3.28 0 0 0 .23-.28 9.49 9.49 0 0 0 .72-1.09 1.91 1.91 0 0 0 .21-.72.65.65 0 0 0-.2-.53.69.69 0 0 0-.54-.2.61.61 0 0 0-.53.22 2.34 2.34 0 0 0-.34.64 3 3 0 0 1-.33.65.71.71 0 0 1-.54.23.91.91 0 0 1-.65-.23 1 1 0 0 1-.28-.62 2.55 2.55 0 0 1 .38-1.35 2.9 2.9 0 0 1 1-1A3 3 0 0 1 18 13a2.54 2.54 0 0 1 1 .19 2.17 2.17 0 0 1 .85.51 2.39 2.39 0 0 1 .58.8 2.33 2.33 0 0 1 .21 1 2.75 2.75 0 0 1-.26 1.19 4.21 4.21 0 0 1-.58.94 11.56 11.56 0 0 1-.93 1.05 11.15 11.15 0 0 0-.87 1h2a.86.86 0 0 1 .64.25 1.11 1.11 0 0 1 .23.62.79.79 0 0 1-.25.61.78.78 0 0 1-.65.27Z',
                Hat: 'M45.62 33a17.85 17.85 0 0 0-4.76-.7s-1.71-15.38-6-15.38c-2 0-4.32 2-5.9 2s-3.93-2-5.9-2c-4.25 0-6 15.38-6 15.38a17.85 17.85 0 0 0-4.76.7c-1.94.69-2.6 2.61-1.21 3.91 2.07 1.93 7.81 4 17.83 4.13 10-.16 15.76-2.2 17.83-4.13 1.47-1.28.81-3.2-1.13-3.91Z',
                Stamp: 'M29 11c-8.2 0-14.86 13-14.86 21.22a14.86 14.86 0 0 0 29.72 0C43.86 24 37.2 11 29 11Zm.18 29.16a8.53 8.53 0 1 1 8.52-8.53 8.53 8.53 0 0 1-8.52 8.49ZM25.08 29.42a1.41 1.41 0 1 0 2.82 0 1.41 1.41 0 0 0-2.82 0Zm5.37 0a1.41 1.41 0 1 0 2.82 0 1.41 1.41 0 0 0-2.82 0Zm2.2 3.13a.91.91 0 0 0-1.11.64 2.4 2.4 0 0 1-4.64 0 .91.91 0 1 0-1.75.47 4.21 4.21 0 0 0 8.14 0 .91.91 0 0 0-.64-1.11Z',
                Grenade: 'm41.24 26.11 1.95-2a1.91 1.91 0 0 0 0-2.71l-3.29-3.23.21-.21a1 1 0 0 0 0-1.45l-3.33-3.32a1 1 0 0 0-1.46 0l-1.92 1.93a4.57 4.57 0 1 0-5.28 7.31C23.8 23 19 25.21 16.69 27.57A10.18 10.18 0 0 0 17.07 42a10.18 10.18 0 0 0 14.4.3c3-3 6-9.87 5.32-14.68l.14.14a1.89 1.89 0 0 0 1.51.55L40 29.92a1.52 1.52 0 0 1 .29 1.65l-5.21 12.12 1.29.5a.88.88 0 0 0 1.05-.45l6.51-12.28a1.54 1.54 0 0 0-.09-1.59Zm-14.3-7.75a3.21 3.21 0 0 1 6.25-1.05l-2 2a1.91 1.91 0 0 0-.37 2.18 2.93 2.93 0 0 1-.67.07 3.21 3.21 0 0 1-3.21-3.2Z',
                Melee: 'M12.4 46.3c.7.6 1.7.9 2.6.6.6-.2 1.2-.6 1.6-1.1L25 36c.2-.3.2-.6 0-.9v-.2l2.1-2.1h.1c3.1-.5 12.2-2.2 16.7-6.2 1.6-1.4 2.6-3.3 3-5.4.3-2.1 0-4.2-1.1-6.1-.6-1.2-1.6-2.2-2.8-2.8-1.8-1-4-1.4-6.1-1.1-2.1.3-4 1.4-5.4 3-4.1 4.6-5.8 13.6-6.2 16.7v.1l-2.2 2c-.3-.3-.7-.3-1 0l-9.8 8.4c-.5.4-.9 1-1.1 1.6-.3.9-.1 2 .7 2.7l.5.6zm20.4-31c1.4-1.6 3.4-2.6 5.6-2.6.5 0 .9 0 1.4.1-2.2.8-4.1 2.1-5.7 3.8-2.3 2.4-4.3 5.7-5.8 8.6.9-3.5 2.4-7.5 4.5-9.9zm2.6 2.6c2.3-2.5 4.8-3.6 6.6-3.6h.5L28.9 27.9c1.5-3.1 3.9-7.3 6.5-10zm8.3-2.4c.3 1.8-.8 4.5-3.6 7.1-2.8 2.6-6.9 4.9-10 6.5l13.6-13.6zm-1 9.7c-2.4 2.2-6.4 3.6-9.9 4.6 2.9-1.5 6.2-3.6 8.6-5.8 1.7-1.5 3-3.5 3.8-5.7.2 1.3.1 2.6-.3 3.8-.4 1.1-1.2 2.2-2.2 3.1z'
            };

            const BABYLON_MIRROR = -1;
            const SUN_DIR = new THREE.Vector3(-0.2, 1, 0.1).normalize();

            const SHELL_VERT = `
#include <common>
#include <skinning_pars_vertex>
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vObjPos;
varying vec3 vObjNrm;
void main() {
  #ifdef USE_COLOR
    vColor = color;
  #else
    vColor = vec3(1.0);
  #endif
  vObjPos = position;
  vObjNrm = normal;
  vec3 objectNormal = normal;
  vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vNormal = normalize(normalMatrix * objectNormal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`;
            const STAMP_SIZE = 0.32;
            const STAMP_TILE = 1 / 32;
            const STAMP_FACING = -1;

            const SHELL_FRAG = `
uniform vec3 shellColor;
uniform float hp;
uniform vec3 sunDir;
uniform sampler2D stampMap;
uniform vec4 stampRect;
uniform vec2 stampCenter;
uniform float stampScale;
uniform float stampEnabled;
uniform float stampFacing;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vObjPos;
varying vec3 vObjNrm;
void main() {
  vec3 mask = pow(clamp((vColor + vec3(0.165) * hp) * 6.0, 0.0, 1.0), vec3(0.5));
  vec3 base = shellColor * mask;
  if (stampEnabled > 0.5 && vObjNrm.z * stampFacing > 0.0) {
    vec2 local = (vec2(-vObjPos.x * stampFacing, vObjPos.y) - stampCenter) / stampScale + 0.5;
    if (local.x >= 0.0 && local.x <= 1.0 && local.y >= 0.0 && local.y <= 1.0) {
      vec4 stamp = texture2D(stampMap, stampRect.xy + local * stampRect.zw);
      base = mix(base, stamp.rgb, stamp.a);
    }
  }
  float diff = max(dot(normalize(vNormal), normalize(sunDir)), 0.0);
  gl_FragColor = vec4(base * (0.45 + 0.7 * diff), 1.0);
}
`;
            const STAMP_INSET = 0.5 / 4096;

            function stampRect(x, y) {
                return new THREE.Vector4(
                    x * STAMP_TILE + STAMP_INSET,
                    1 - (y + 1) * STAMP_TILE + STAMP_INSET,
                    STAMP_TILE - 2 * STAMP_INSET,
                    STAMP_TILE - 2 * STAMP_INSET
                );
            }

            function makeShellMat() {
                return new THREE.ShaderMaterial({
                    vertexShader: SHELL_VERT,
                    fragmentShader: SHELL_FRAG,
                    side: THREE.DoubleSide,
                    uniforms: {
                        shellColor: { value: new THREE.Color(1, 1, 1) },
                        hp: { value: 1.0 },
                        sunDir: { value: SUN_DIR },
                        stampMap: { value: null },
                        stampRect: { value: stampRect(1, 0) },
                        stampCenter: { value: new THREE.Vector2(0, 0) },
                        stampScale: { value: STAMP_SIZE },
                        stampEnabled: { value: 0 },
                        stampFacing: { value: STAMP_FACING }
                    }
                });
            }

            function applyShellMat(obj) {
                const mats = [];
                obj.traverse(child => {
                    if (!child.isMesh) return;
                    const geo = child.geometry;
                    const mat = makeShellMat();
                    if (geo?.attributes?.color) mat.defines = { USE_COLOR: '' };
                    child.material = mat;
                    mats.push(mat);
                });
                return mats;
            }

            function extractRig(src, name) {
                const rig = new THREE.Group();
                const mesh = src.getObjectByName(name);
                if (!mesh) return rig;
                if (mesh.isSkinnedMesh && mesh.skeleton?.bones.length) {
                    let joint = mesh.skeleton.bones[0];
                    while (joint.parent && joint.parent !== src) joint = joint.parent;
                    rig.add(joint);
                }
                rig.add(mesh);
                return rig;
            }

            function makeWeapon(scene, name, clips) {
                const src = cloneRig(scene);
                const clip = clips?.find(c => c.name === 'fire' || c.name === 'melee') ?? clips?.[0];
                if (clip) {
                    const mixer = new THREE.AnimationMixer(src);
                    mixer.clipAction(clip).play();
                    mixer.update(0);
                }
                const rig = extractRig(src, name);
                rig.updateMatrixWorld(true);
                return rig;
            }

            function makeActor(handsRig, mirrored) {
                const root = new THREE.Group();
                const head = new THREE.Group();
                head.position.y = 0.3;
                root.add(head);
                const gunCtr = new THREE.Group();
                gunCtr.rotation.x = 0.035;
                if (mirrored) gunCtr.scale.x = -1;
                head.add(gunCtr);
                const hands = cloneRig(handsRig);
                const handMats = applyShellMat(hands);
                gunCtr.add(hands);
                return {
                    root, head, gunCtr, handMats,
                    grip: hands.getObjectByName('gripHand'),
                    fore: hands.getObjectByName('foreHand')
                };
            }

            const setWeaponSkeleton = (actor, rig) => { actor.weaponGrip = rig.getObjectByName('gripHand'); };
            const handToWeapon = (actor) => {
                if (!actor.weaponGrip) return;
                actor.grip.scale.set(1, -1, 1);
                actor.grip.position.copy(actor.weaponGrip.position);
                actor.grip.quaternion.copy(actor.weaponGrip.quaternion);
            };
            const freeHand = (bone) => {
                bone.scale.set(1, 1, 1);
                bone.position.set(-0.34, -0.1, 0);
                bone.rotation.set(Math.PI + 0.2, 1.5, 1.2);
            };

            const applyPose = (d, s) => {
                if (d.hat) d.hat.visible = s.hat;
                for (const m of d.stampMats) m.uniforms.stampEnabled.value = s.stamp ? 1 : 0;

                if (d.primary) {
                    d.primary.visible = s.primary;
                    if (s.primary) {
                        setWeaponSkeleton(d.avatar, d.primary);
                        handToWeapon(d.avatar);
                        d.dual.fore.scale.setScalar(0);
                    }
                }
                if (d.secondary) {
                    d.secondary.visible = s.secondary;
                    if (s.secondary) {
                        setWeaponSkeleton(d.dual, d.secondary);
                        handToWeapon(d.dual);
                        d.avatar.fore.scale.setScalar(0);
                    }
                }
                if (d.grenade) {
                    d.grenade.visible = s.grenade;
                    if (s.grenade && s.secondary) {
                        d.dual.root.add(d.grenade);
                        d.grenade.position.set(-0.29, 0.17, 0);
                        d.grenade.rotation.set(0, -(Math.PI + 0.3), 0.3);
                    } else if (s.grenade) {
                        d.avatar.fore.add(d.grenade);
                        d.grenade.position.set(0.01, -0.01, 0.08);
                        d.grenade.rotation.set(1.56, -(Math.PI + 0.4), 0.15);
                        d.dual.grip.scale.setScalar(0);
                        d.avatar.fore.scale.set(1, 1, 1);
                        d.avatar.fore.position.set(-0.25, -0.11, -0.25);
                        d.avatar.fore.rotation.set(-1.7 + Math.PI, Math.PI + 0.1, Math.PI);
                    }
                }
                if (d.melee && d.meleeHolder) {
                    d.melee.visible = s.melee;
                    if (s.melee && s.primary) {
                        d.meleeHolder.add(d.melee);
                        d.melee.position.copy(d.meleeHolder.userData.offset);
                        d.melee.rotation.set(0, 0, 0);
                        d.meleeHolder.position.set(0.29, 0.21, 0.06);
                        d.meleeHolder.rotation.set(1.55, Math.PI + 0.3, -0.3);
                    } else if (s.melee) {
                        d.avatar.gunCtr.add(d.melee);
                        d.melee.position.set(0, 0, 0);
                        d.melee.rotation.set(0, 0, 0);
                        setWeaponSkeleton(d.avatar, d.melee);
                        handToWeapon(d.avatar);
                        d.dual.fore.scale.setScalar(0);
                    }
                }
                if (!s.grenade && !s.secondary) {
                    d.dual.grip.scale.setScalar(0);
                    freeHand(d.avatar.fore);
                }
                if (!s.primary && !s.melee) {
                    d.avatar.grip.scale.setScalar(0);
                    freeHand(d.dual.fore);
                } else {
                    d.avatar.grip.scale.set(1, -1, 1);
                    d.dual.fore.scale.setScalar(0);
                }
            };

            function useLocalStorage(key, def) {
                const [val, setVal] = useState(def);
                useEffect(() => {
                    const stored = localStorage.getItem(`solas-photobooth-${key}`);
                    if (!stored) return;
                    try {
                        setVal(typeof def === 'string' ? stored : JSON.parse(stored));
                    } catch { }
                }, []);
                const set = (v) => {
                    setVal(prev => {
                        const next = typeof v === 'function' ? v(prev) : v;
                        try {
                            localStorage.setItem(`solas-photobooth-${key}`, typeof next === 'object' ? JSON.stringify(next) : String(next));
                        } catch (_) {}
                        return next;
                    });
                };
                return [val, set];
            }

            // Compressed Low-Resolution PNG/WebP Thumbnail Cache (max 220 tiny thumbnails in RAM)
            const THUMB_CACHE = new Map();
            const MAX_THUMBS = 220;
            let thumbCanvas = null;
            let thumbCtx = null;

            function setThumbCache(url, val) {
                if (THUMB_CACHE.has(url)) THUMB_CACHE.delete(url);
                THUMB_CACHE.set(url, val);
                while (THUMB_CACHE.size > MAX_THUMBS) {
                    const first = THUMB_CACHE.keys().next().value;
                    THUMB_CACHE.delete(first);
                }
            }

            function compressItemThumb(url, sizePx = 56) {
                if (THUMB_CACHE.has(url)) return Promise.resolve(THUMB_CACHE.get(url));
                return new Promise((resolve) => {
                    const img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.decoding = 'async';
                    img.onload = () => {
                        try {
                            if (!thumbCanvas) {
                                thumbCanvas = document.createElement('canvas');
                                thumbCtx = thumbCanvas.getContext('2d');
                            }
                            thumbCanvas.width = sizePx;
                            thumbCanvas.height = sizePx;
                            thumbCtx.clearRect(0, 0, sizePx, sizePx);
                            const scale = Math.min(sizePx / img.naturalWidth, sizePx / img.naturalHeight);
                            const dw = Math.max(1, Math.round(img.naturalWidth * scale));
                            const dh = Math.max(1, Math.round(img.naturalHeight * scale));
                            thumbCtx.drawImage(img, (sizePx - dw) >> 1, (sizePx - dh) >> 1, dw, dh);
                            let out = thumbCanvas.toDataURL('image/webp', 0.62);
                            if (!out || out.length < 30) out = thumbCanvas.toDataURL('image/png');
                            setThumbCache(url, out);
                            resolve(out);
                        } catch (_) {
                            setThumbCache(url, url);
                            resolve(url);
                        }
                        img.src = '';
                    };
                    img.onerror = () => resolve(url);
                    img.src = url;
                });
            }

            function CompressedThumb({ url, className, style, alt, onMouseEnter, onMouseLeave, onClick }) {
                const imgRef = useRef(null);
                const [src, setSrc] = useState(() => THUMB_CACHE.get(url) || '');

                useEffect(() => {
                    if (THUMB_CACHE.has(url)) {
                        setSrc(THUMB_CACHE.get(url));
                        return;
                    }
                    const el = imgRef.current;
                    if (!el) return;
                    let alive = true;
                    const loadThumb = () => compressItemThumb(url, 56).then((res) => { if (alive) setSrc(res); });
                    if (typeof IntersectionObserver !== 'function') {
                        loadThumb();
                        return () => { alive = false; };
                    }
                    const io = new IntersectionObserver((entries) => {
                        if (entries.some((en) => en.isIntersecting)) {
                            io.disconnect();
                            loadThumb();
                        }
                    }, { rootMargin: '120px' });
                    io.observe(el);
                    return () => { alive = false; io.disconnect(); };
                }, [url]);

                return html`
                  <img ref=${imgRef} src=${src || undefined} alt=${alt || ''} class=${className}
                    style=${Object.assign({ opacity: src ? 1 : 0.2, transition: 'opacity 0.12s' }, style || {})}
                    onMouseEnter=${onMouseEnter} onMouseLeave=${onMouseLeave} onClick=${onClick} />
                `;
            }

            const lucide = (paths) => (props = {}) => html`
  <svg xmlns="http://www.w3.org/2000/svg" width=${props.size || 16} height=${props.size || 16} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    ${paths.map((p, i) => html`<path key=${i} d=${p} />`)}
  </svg>
`;
            const SearchIconFull = (props) => html`
  <svg xmlns="http://www.w3.org/2000/svg" width=${props?.size || 16} height=${props?.size || 16} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="search-icon">
    <path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />
  </svg>
`;
            const XIconSvg = lucide(['M18 6 6 18', 'm6 6 12 12']);
            const CheckIconSvg = lucide(['M20 6 9 17l-5-5']);
            const ChevronDownSvg = lucide(['m6 9 6 6 6-6']);
            const SlidersIcon = (props) => html`
  <svg xmlns="http://www.w3.org/2000/svg" width=${props?.size || 20} height=${props?.size || 20} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M10 5H3" /><path d="M12 19H3" /><path d="M14 3v4" /><path d="M16 17v4" /><path d="M21 12h-9" />
    <path d="M21 19h-5" /><path d="M21 5h-7" /><path d="M8 10v4" /><path d="M8 12H3" />
  </svg>
`;
            const ShirtIconSvg = (props) => html`
  <svg xmlns="http://www.w3.org/2000/svg" width=${props?.size || 20} height=${props?.size || 20} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
  </svg>
`;

            const uf_filter = (haystack, query) => {
                const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
                if (!words.length) return haystack.map((_, i) => i);
                const out = [];
                haystack.forEach((h, i) => {
                    const low = h.toLowerCase();
                    if (words.every(w => low.includes(w))) out.push(i);
                });
                return out;
            };

            function App() {
                const mountRef = useRef(null);

                const [active3d, setActive3d] = useState(false);
                const [ready3d, setReady3d] = useState(false);
                const [loadingLabel, setLoadingLabel] = useState('');
                const [selectedPreviewItem, setSelectedPreviewItem] = useState(null);
                const [activatedSlots, setActivatedSlots] = useState({
                    primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false
                });

                const [scale, setScale] = useLocalStorage('scale', 1);
                const [crack, setCrack] = useLocalStorage('crack', 0);

                const [background, setBackground] = useLocalStorage('background', 'none');
                const [backgroundName, setBackgroundName] = useState('');
                const [backgroundURL, setBackgroundURL] = useState('');

                const [eggColor, setEggColor] = useLocalStorage('eggColor', '#ffffff');
                const [itemTab, setItemTab] = useLocalStorage('itemTab', 'Primary');

                const [selectedGunID, setSelectedGunID] = useLocalStorage('gunId', 0);

                const [primaryItems, setPrimaryItems] = useLocalStorage('primaryItems', [3100, 3600, 3400, 3800, 4000, 4200, 4500]);
                const [secondaryItem, setSecondaryItem] = useLocalStorage('secondaryItem', 3000);
                const [hatItem, setHatItem] = useLocalStorage('hatItem', 1001);
                const [stampItem, setStampItem] = useLocalStorage('stampItem', 2001);
                const [grenadeItem, setGrenadeItem] = useLocalStorage('grenadeItem', 16000);
                const [meleeItem, setMeleeItem] = useLocalStorage('meleeItem', 15000);

                const [items, setItems] = useState([]);
                const [backgrounds, setBackgrounds] = useState({});
                const [searchQuery, setSearchQuery] = useState('');

                const [pose, setPose] = useLocalStorage('pose', {
                    primary: true, secondary: true, hat: true, stamp: true, grenade: true, melee: true
                });

                const [previewURL, setPreviewURL] = useState('');
                const [previewBlob, setPreviewBlob] = useState(null);

                const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
                const [mobileView, setMobileView] = useState('egg');

                const [bgOpen, setBgOpen] = useState(false);
                const [bgPos, setBgPos] = useState(null);
                const bgWrapRef = useRef(null);
                const bgTriggerRef = useRef(null);

                const [hoverTip, setHoverTip] = useState(null);
                const itemGridRef = useRef(null);
                const showTip = (e, text) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoverTip({ text, x: rect.left + rect.width / 2, y: rect.top });
                };
                const hideTip = () => setHoverTip(null);

                const dialogRef = useRef(null);

                const positionBgMenu = () => {
                    const el = bgTriggerRef.current;
                    if (!el) return;
                    const rect = el.getBoundingClientRect();
                    const margin = 8;
                    const spaceBelow = window.innerHeight - rect.bottom - margin;
                    const spaceAbove = rect.top - margin;
                    const openUp = spaceBelow < 220 && spaceAbove > spaceBelow;
                    setBgPos({
                        left: rect.left,
                        width: rect.width,
                        top: openUp ? undefined : rect.bottom + 4,
                        bottom: openUp ? (window.innerHeight - rect.top + 4) : undefined,
                        maxHeight: Math.max(120, (openUp ? spaceAbove : spaceBelow) - 4)
                    });
                };

                const toggleBgMenu = () => {
                    if (!bgOpen) positionBgMenu();
                    setBgOpen(o => !o);
                };

                useEffect(() => {
                    const l = () => setIsMobile(window.innerWidth < 768);
                    window.addEventListener('resize', l);
                    return () => window.removeEventListener('resize', l);
                }, []);

                useEffect(() => {
                    if (!bgOpen) return;
                    const onDown = (e) => { if (bgWrapRef.current && !bgWrapRef.current.contains(e.target)) setBgOpen(false); };
                    const onKey = (e) => { if (e.key === 'Escape') setBgOpen(false); };
                    const onReflow = () => positionBgMenu();
                    document.addEventListener('mousedown', onDown);
                    document.addEventListener('keydown', onKey);
                    window.addEventListener('resize', onReflow);
                    return () => {
                        document.removeEventListener('mousedown', onDown);
                        document.removeEventListener('keydown', onKey);
                        window.removeEventListener('resize', onReflow);
                    };
                }, [bgOpen]);

                useEffect(() => {
                    const dlg = dialogRef.current;
                    if (!dlg) return;
                    if (previewURL) { if (!dlg.open) dlg.showModal(); }
                    else if (dlg.open) dlg.close();
                }, [previewURL]);

                // Only fetch lightweight JSON metadata at startup — zero 3D GLBs, zero WebGL, zero textures!
                useEffect(() => {
                    fetch(LOFT_URL + '/data/items.json?ftc=1')
                        .then(res => res.json())
                        .then(d => { if (Array.isArray(d)) setItems(d); })
                        .catch(err => console.error('failed to resolve items.json', err));

                    fetch(LOFT_URL + '/photobooth/backgrounds.json?ftc=1')
                        .then(res => res.json())
                        .then(d => { if (d && typeof d === 'object') setBackgrounds(d); })
                        .catch(err => console.error('failed to resolve backgrounds.json', err));
                }, []);

                const tabItems = useMemo(
                    () => items
                        .filter(e => e.item_type_name === itemTab)
                        .filter(e => e.item_type_name === 'Primary' ? e.exclusive_for_class === selectedGunID : true),
                    [items, itemTab, selectedGunID]
                );

                const itemsById = useMemo(() => new Map(items.map(i => [i.id, i])), [items]);

                const bgOptions = useMemo(() => [
                    { value: 'none', label: 'None' },
                    { value: 'custom', label: 'Custom' },
                    ...Object.entries(backgrounds).map(([id, name]) => ({ value: id, label: name }))
                ], [backgrounds]);

                const backgroundLabel = bgOptions.find(o => o.value === background)?.label ?? 'None';

                const chooseBackground = (value) => {
                    setBackground(value);
                    setBgOpen(false);
                    if (value !== 'custom' && isMobile) setMobileView('egg');
                };

                const haystack = tabItems.map(e => {
                    const tags = e.item_data?.tags?.length ? e.item_data.tags.join(' ') : '';
                    return `${e.name} ${tags}`.trim();
                });

                const visibleItems = searchQuery.trim()
                    ? uf_filter(haystack, searchQuery).map(i => tabItems[i])
                    : tabItems;

                const TEX_KEYS = [
                    'map', 'alphaMap', 'aoMap', 'bumpMap', 'displacementMap', 'emissiveMap',
                    'envMap', 'lightMap', 'metalnessMap', 'normalMap', 'roughnessMap', 'specularMap'
                ];

                const textureRef = useRef(null);
                const texturePromiseRef = useRef(null);
                const dracoRef = useRef(null);
                const dracoTimerRef = useRef(null);
                const loaderRef = useRef(null);
                const mirrorRef = useRef(null);
                const inflightCountRef = useRef(0);
                const slotSeqRef = useRef({});
                const mounted3dRef = useRef(false);
                const slotsRef = useRef({
                    primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false
                });
                const r = useRef({ down: false, rotY: 0, rotX: 0, lastX: 0, lastY: 0 });

                const tryRender = () => {
                    if (r.current.renderer && r.current.camera && r.current.scene)
                        r.current.renderer.render(r.current.scene, r.current.camera);
                };

                const collectResources = (obj, out = new Set()) => {
                    if (!obj) return out;
                    obj.traverse(child => {
                        if (!child.isMesh) return;
                        if (child.geometry) out.add(child.geometry);
                        const mats = Array.isArray(child.material) ? child.material : [child.material];
                        for (const mat of mats) {
                            if (!mat) continue;
                            out.add(mat);
                            for (const tk of TEX_KEYS) {
                                if (mat[tk]) out.add(mat[tk]);
                            }
                            if (mat.uniforms) {
                                for (const u of Object.values(mat.uniforms)) {
                                    if (u && u.value && u.value.isTexture) out.add(u.value);
                                }
                            }
                        }
                    });
                    return out;
                };

                const disposeTree = (obj, skipSet = null) => {
                    if (!obj) return;
                    obj.traverse(child => {
                        if (child.isSkinnedMesh) child.skeleton?.dispose();
                        if (!child.isMesh) return;
                        if (child.geometry && (!skipSet || !skipSet.has(child.geometry))) {
                            child.geometry.dispose();
                        }
                        const mats = Array.isArray(child.material) ? child.material : [child.material];
                        for (const mat of mats) {
                            if (!mat) continue;
                            if (!skipSet || !skipSet.has(mat)) {
                                for (const tk of TEX_KEYS) {
                                    const tex = mat[tk];
                                    if (tex && (!skipSet || !skipSet.has(tex))) tex.dispose();
                                }
                                mat.dispose();
                            }
                        }
                    });
                    r.current.renderer?.renderLists?.dispose();
                };

                function getDracoLoader() {
                    if (!dracoRef.current) {
                        const dl = new DRACOLoader();
                        if (window.__DRACO_DECODER_SRC__) {
                            dl.setDecoderConfig({ type: 'js' });
                            dl._loadLibrary = (url) => {
                                if (url === 'draco_decoder.js') return Promise.resolve(window.__DRACO_DECODER_SRC__);
                                return Promise.reject(new Error('unexpected draco library request: ' + url));
                            };
                        } else {
                            dl.setDecoderPath(window.__SOLAS_CDN_DRACO__ || 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
                        }
                        dl.setWorkerLimit(1);
                        dracoRef.current = dl;
                    }
                    if (!loaderRef.current) {
                        loaderRef.current = new GLTFLoader();
                    }
                    loaderRef.current.setDRACOLoader(dracoRef.current);
                    return loaderRef.current;
                }

                function scheduleDracoCleanup() {
                    if (dracoTimerRef.current) clearTimeout(dracoTimerRef.current);
                    dracoTimerRef.current = setTimeout(() => {
                        if (inflightCountRef.current <= 0 && dracoRef.current) {
                            dracoRef.current.dispose();
                            dracoRef.current = null;
                        }
                    }, 600);
                }

                function buildDoll(mirror, hatsScene) {
                    if (!hatsScene) return null;
                    const handsRig = extractRig(cloneRig(hatsScene), 'hands');
                    const avatar = makeActor(handsRig, true);
                    const dual = makeActor(handsRig, false);
                    mirror.add(avatar.root, dual.root);
                    const d = { avatar, dual, stampMats: [], handMats: [...avatar.handMats, ...dual.handMats] };
                    const eggSrc = hatsScene.getObjectByName('egg');
                    if (eggSrc) {
                        const egg = eggSrc.clone();
                        egg.position.y = 0.32;
                        d.stampMats = applyShellMat(egg);
                        avatar.root.add(egg);
                        d.egg = egg;
                        if (textureRef.current) for (const m of d.stampMats) m.uniforms.stampMap.value = textureRef.current;
                    }
                    const holder = new THREE.Group();
                    holder.userData.offset = new THREE.Vector3();
                    avatar.root.add(holder);
                    d.meleeHolder = holder;
                    return d;
                }

                function loadGlbAndExtract(key, slot, seq, extractor) {
                    setLoadingLabel(`Loading ${key.replace('_', ' ')}...`);
                    inflightCountRef.current += 1;
                    const gltfLoader = getDracoLoader();
                    return new Promise((res) => {
                        gltfLoader.load(
                            LOFT_URL + `/models/${key}.glb?ftc=1`,
                            g => {
                                inflightCountRef.current = Math.max(0, inflightCountRef.current - 1);
                                setLoadingLabel('');
                                const stale = (slotSeqRef.current[slot] !== seq) ||
                                    (slot !== 'base' && (!mounted3dRef.current || !r.current.doll));
                                if (stale) {
                                    disposeTree(g.scene);
                                    scheduleDracoCleanup();
                                    res(null);
                                    return;
                                }
                                let extracted = null;
                                try {
                                    extracted = extractor(g.scene, g.animations);
                                } catch (err) {
                                    console.error('extract failed:', key, err);
                                }
                                if (extracted) {
                                    extracted.traverse(child => {
                                        const mat = child.material;
                                        if (!mat) return;
                                        for (const m of Array.isArray(mat) ? mat : [mat]) m.side = THREE.DoubleSide;
                                    });
                                }
                                const kept = collectResources(extracted);
                                if (mirrorRef.current) collectResources(mirrorRef.current, kept);
                                disposeTree(g.scene, kept);
                                scheduleDracoCleanup();
                                res(extracted);
                            },
                            undefined,
                            e => {
                                console.error('failed:', key, e);
                                inflightCountRef.current = Math.max(0, inflightCountRef.current - 1);
                                setLoadingLabel('');
                                scheduleDracoCleanup();
                                res(null);
                            }
                        );
                    });
                }

                function ensureStampTexture() {
                    if (textureRef.current) return Promise.resolve(textureRef.current);
                    if (texturePromiseRef.current) return texturePromiseRef.current;
                    setLoadingLabel('Loading stamps atlas...');
                    texturePromiseRef.current = new Promise((resolve) => {
                        const img = new Image();
                        img.crossOrigin = 'anonymous';
                        img.decoding = 'async';
                        img.onload = () => {
                            try {
                                const c = document.createElement('canvas');
                                c.width = 2048;
                                c.height = 2048;
                                c.getContext('2d').drawImage(img, 0, 0, 2048, 2048);
                                const tex = new THREE.CanvasTexture(c);
                                tex.colorSpace = THREE.SRGBColorSpace;
                                tex.flipY = true;
                                tex.generateMipmaps = false;
                                tex.minFilter = THREE.LinearFilter;
                                tex.needsUpdate = true;
                                if (!mounted3dRef.current || !slotsRef.current.stamp || !r.current.doll) {
                                    tex.dispose();
                                    texturePromiseRef.current = null;
                                    setLoadingLabel('');
                                    resolve(null);
                                    img.src = '';
                                    return;
                                }
                                textureRef.current = tex;
                                for (const m of r.current.doll.stampMats) m.uniforms.stampMap.value = tex;
                                setLoadingLabel('');
                                resolve(tex);
                            } catch (_) {
                                setLoadingLabel('');
                                texturePromiseRef.current = null;
                                resolve(null);
                            }
                            img.src = '';
                        };
                        img.onerror = () => { setLoadingLabel(''); texturePromiseRef.current = null; resolve(null); };
                        img.src = LOFT_URL + '/items/stamps.png?ftc=1';
                    });
                    return texturePromiseRef.current;
                }

                // Initialize WebGLRenderer & base egg rig ONLY once user clicks an item
                useEffect(() => {
                    if (!active3d) {
                        mounted3dRef.current = false;
                        return;
                    }
                    const el = mountRef.current;
                    if (!el) return;

                    mounted3dRef.current = true;
                    const renderer = new THREE.WebGLRenderer({
                        antialias: false, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: false
                    });
                    renderer.setPixelRatio(1);
                    renderer.setSize(el.clientWidth || 480, el.clientHeight || 480);
                    renderer.outputColorSpace = THREE.SRGBColorSpace;
                    renderer.toneMapping = THREE.ACESFilmicToneMapping;
                    renderer.toneMappingExposure = 1.05;
                    el.prepend(renderer.domElement);
                    r.current.renderer = renderer;

                    const scene = new THREE.Scene();
                    r.current.scene = scene;

                    const camera = new THREE.PerspectiveCamera(
                        THREE.MathUtils.radToDeg(0.5),
                        Math.max(0.5, (el.clientWidth || 480) / (el.clientHeight || 480)),
                        0.1,
                        10
                    );
                    camera.position.set(0, 0.35 + 3.4 * Math.cos(1.5), -3.4 * Math.sin(1.5));
                    camera.lookAt(0, 0.35, 0);
                    r.current.camera = camera;

                    scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.0));
                    const sun = new THREE.DirectionalLight(0xffffff, 2.3);
                    sun.position.copy(SUN_DIR);
                    scene.add(sun);
                    const fill = new THREE.DirectionalLight(0xadd8e6, 0.65);
                    fill.position.set(1, 0.5, -0.5);
                    scene.add(fill);

                    const mirror = new THREE.Group();
                    mirror.scale.x = BABYLON_MIRROR;
                    scene.add(mirror);
                    mirrorRef.current = mirror;

                    const shadow = new THREE.Mesh(
                        new THREE.CircleGeometry(0.25, 24),
                        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45, depthWrite: false })
                    );
                    shadow.rotation.x = -Math.PI / 2;
                    mirror.add(shadow);
                    r.current.shadow = shadow;

                    const baseSeq = slotSeqRef.current.base = (slotSeqRef.current.base || 0) + 1;
                    loadGlbAndExtract('hats', 'base', baseSeq, (hatsScene) => {
                        if (!mounted3dRef.current) return null;
                        r.current.doll = buildDoll(mirror, hatsScene);
                        return mirror;
                    }).then((built) => {
                        if (!mounted3dRef.current || !built) return;
                        setReady3d(true);
                        tryRender();
                    });

                    const loop = () => {
                        r.current.raf = undefined;
                        const c = r.current;
                        const d = c.doll;
                        let stillMoving = false;
                        if (d) {
                            for (const actor of [d.avatar, d.dual]) {
                                const dRY = c.rotY - actor.root.rotation.y;
                                const dRX = c.rotX - actor.head.rotation.x;
                                if (Math.abs(dRY) > 0.0001 || Math.abs(dRX) > 0.0001) stillMoving = true;
                                actor.head.rotation.x += dRX / 5;
                                actor.root.rotation.y += dRY / 5;
                                actor.root.rotation.x = actor.head.rotation.x * 0.5;
                            }
                        }
                        renderer.render(scene, camera);
                        if (stillMoving) r.current.raf = requestAnimationFrame(loop);
                    };

                    const scheduleRender = () => { if (!r.current.raf) r.current.raf = requestAnimationFrame(loop); };
                    const cvs = renderer.domElement;
                    const onMove = (e) => {
                        if (!r.current.down) return;
                        const dx = e.clientX - r.current.lastX;
                        const dy = e.clientY - r.current.lastY;
                        r.current.rotY -= dx * 0.01;
                        r.current.rotX = THREE.MathUtils.clamp(r.current.rotX - dy * 0.005, -0.75, 0.75);
                        r.current.lastX = e.clientX;
                        r.current.lastY = e.clientY;
                        scheduleRender();
                    };
                    const onDown = (e) => { r.current.down = true; r.current.lastX = e.clientX; r.current.lastY = e.clientY; cvs.setPointerCapture(e.pointerId); };
                    const onUp = () => { r.current.down = false; };
                    cvs.addEventListener('pointerdown', onDown);
                    cvs.addEventListener('pointermove', onMove);
                    cvs.addEventListener('pointerup', onUp);
                    cvs.addEventListener('pointerleave', onUp);

                    const ro = new ResizeObserver(() => {
                        if (!el || !mounted3dRef.current) return;
                        const w = el.clientWidth || 480;
                        const h = el.clientHeight || 480;
                        renderer.setPixelRatio(1);
                        renderer.setSize(w, h);
                        camera.aspect = w / h;
                        camera.updateProjectionMatrix();
                        renderer.render(scene, camera);
                    });
                    ro.observe(el);

                    return () => {
                        mounted3dRef.current = false;
                        setReady3d(false);
                        if (r.current.raf) cancelAnimationFrame(r.current.raf);
                        if (dracoTimerRef.current) clearTimeout(dracoTimerRef.current);
                        cvs.removeEventListener('pointerdown', onDown);
                        cvs.removeEventListener('pointermove', onMove);
                        cvs.removeEventListener('pointerup', onUp);
                        cvs.removeEventListener('pointerleave', onUp);
                        ro.disconnect();

                        disposeTree(mirror);
                        mirrorRef.current = null;
                        r.current.doll = null;
                        r.current.renderer = null;
                        r.current.scene = null;
                        r.current.camera = null;

                        shadow.geometry.dispose();
                        shadow.material.dispose();
                        textureRef.current?.dispose();
                        textureRef.current = null;
                        texturePromiseRef.current = null;
                        scene.clear();
                        renderer.renderLists?.dispose();
                        renderer.dispose();
                        renderer.forceContextLoss();
                        dracoRef.current?.dispose();
                        dracoRef.current = null;

                        if (el.contains(cvs)) el.removeChild(cvs);
                    };
                }, [active3d]);

                const unloadAll3d = () => {
                    for (const k of ['base', 'primary', 'secondary', 'hat', 'stamp', 'grenade', 'melee']) {
                        slotSeqRef.current[k] = (slotSeqRef.current[k] || 0) + 1;
                    }
                    const blank = { primary: false, secondary: false, hat: false, stamp: false, grenade: false, melee: false };
                    slotsRef.current = blank;
                    setActivatedSlots(blank);
                    setSelectedPreviewItem(null);
                    setLoadingLabel('');
                    setReady3d(false);
                    setActive3d(false);
                };

                const unloadSlot = (slot) => {
                    slotSeqRef.current[slot] = (slotSeqRef.current[slot] || 0) + 1;
                    const d = r.current.doll;
                    if (d) {
                        if (slot === 'primary' && d.primary) {
                            d.avatar.gunCtr.remove(d.primary);
                            disposeTree(d.primary);
                            d.primary = undefined;
                        } else if (slot === 'secondary' && d.secondary) {
                            d.dual.gunCtr.remove(d.secondary);
                            disposeTree(d.secondary);
                            d.secondary = undefined;
                        } else if (slot === 'hat' && d.hat) {
                            d.egg?.remove(d.hat);
                            disposeTree(d.hat);
                            d.hat = undefined;
                        } else if (slot === 'grenade' && d.grenade) {
                            d.grenade.parent?.remove(d.grenade);
                            disposeTree(d.grenade);
                            d.grenade = undefined;
                        } else if (slot === 'melee' && d.melee) {
                            d.melee.parent?.remove(d.melee);
                            disposeTree(d.melee);
                            d.melee = undefined;
                        } else if (slot === 'stamp') {
                            for (const m of d.stampMats) {
                                m.uniforms.stampEnabled.value = 0;
                                m.uniforms.stampMap.value = null;
                            }
                            textureRef.current?.dispose();
                            textureRef.current = null;
                            texturePromiseRef.current = null;
                        }
                    }

                    const nextSlots = { ...slotsRef.current, [slot]: false };
                    slotsRef.current = nextSlots;
                    setActivatedSlots(nextSlots);
                    setPose(p => ({ ...p, [slot]: false }));

                    if (!Object.values(nextSlots).some(Boolean)) {
                        unloadAll3d();
                    } else if (d) {
                        applyPose(d, { ...pose, [slot]: false });
                        tryRender();
                    }
                };

                const swapGun = async (itemId, primaryGunID) => {
                    const d = r.current.doll;
                    if (!d) return;
                    const item = itemsById.get(itemId);
                    if (!item) return;

                    const isPrimary = typeof primaryGunID === 'number';
                    const slot = isPrimary ? 'primary' : 'secondary';
                    const seq = slotSeqRef.current[slot] = (slotSeqRef.current[slot] || 0) + 1;
                    const glbKey = isPrimary ? MODELS[primaryGunID] : 'gun_secondary';
                    const parent = d[isPrimary ? 'avatar' : 'dual'].gunCtr;
                    const current = d[slot];
                    if (current) {
                        parent.remove(current);
                        disposeTree(current);
                        d[slot] = undefined;
                    }

                    const next = await loadGlbAndExtract(glbKey, slot, seq, (src, anims) =>
                        makeWeapon(src, item.item_data.meshName, anims)
                    );
                    if (!next || !mounted3dRef.current || !r.current.doll || !slotsRef.current[slot] || slotSeqRef.current[slot] !== seq) {
                        if (next) disposeTree(next);
                        return;
                    }
                    parent.add(next);
                    r.current.doll[slot] = next;
                    applyPose(r.current.doll, pose);
                    tryRender();
                };

                const swapMelee = async (itemId) => {
                    const d = r.current.doll;
                    if (!d) return;
                    const item = itemsById.get(itemId);
                    if (!item) return;
                    const seq = slotSeqRef.current.melee = (slotSeqRef.current.melee || 0) + 1;
                    if (d.melee) {
                        d.melee.parent?.remove(d.melee);
                        disposeTree(d.melee);
                        d.melee = undefined;
                    }
                    const next = await loadGlbAndExtract('melees', 'melee', seq, (src, anims) =>
                        makeWeapon(src, item.item_data.meshName, anims)
                    );
                    if (!next || !mounted3dRef.current || !r.current.doll || !slotsRef.current.melee || slotSeqRef.current.melee !== seq) {
                        if (next) disposeTree(next);
                        return;
                    }
                    r.current.doll.melee = next;
                    if (r.current.doll.meleeHolder) {
                        const centre = new THREE.Box3().setFromObject(next).getCenter(new THREE.Vector3());
                        r.current.doll.meleeHolder.userData.offset = centre.clone().negate();
                    }
                    applyPose(r.current.doll, pose);
                    tryRender();
                };

                const swapHat = async (itemId) => {
                    const d = r.current.doll;
                    if (!d || !d.egg) return;
                    const item = itemsById.get(itemId);
                    if (!item) return;
                    const seq = slotSeqRef.current.hat = (slotSeqRef.current.hat || 0) + 1;
                    if (d.hat) {
                        d.egg.remove(d.hat);
                        disposeTree(d.hat);
                        d.hat = undefined;
                    }
                    const hat = await loadGlbAndExtract('hats', 'hat', seq, (src) => {
                        const hatSrc = src.getObjectByName(item.item_data.meshName);
                        return hatSrc ? hatSrc.clone() : null;
                    });
                    if (!hat || !mounted3dRef.current || !r.current.doll || !slotsRef.current.hat || slotSeqRef.current.hat !== seq) {
                        if (hat) disposeTree(hat);
                        return;
                    }
                    hat.position.y = -0.02;
                    r.current.doll.egg.add(hat);
                    r.current.doll.hat = hat;
                    applyPose(r.current.doll, pose);
                    tryRender();
                };

                const swapGrenade = async (itemId) => {
                    const d = r.current.doll;
                    if (!d) return;
                    const item = itemsById.get(itemId);
                    if (!item) return;
                    const seq = slotSeqRef.current.grenade = (slotSeqRef.current.grenade || 0) + 1;
                    if (d.grenade) {
                        d.grenade.parent?.remove(d.grenade);
                        disposeTree(d.grenade);
                        d.grenade = undefined;
                    }
                    const grenade = await loadGlbAndExtract('grenades', 'grenade', seq, (src) => {
                        const gSrc = src.getObjectByName(item.item_data.meshName);
                        return gSrc ? gSrc.clone() : null;
                    });
                    if (!grenade || !mounted3dRef.current || !r.current.doll || !slotsRef.current.grenade || slotSeqRef.current.grenade !== seq) {
                        if (grenade) disposeTree(grenade);
                        return;
                    }
                    r.current.doll.dual.root.add(grenade);
                    r.current.doll.grenade = grenade;
                    applyPose(r.current.doll, pose);
                    tryRender();
                };

                useEffect(() => {
                    if (!ready3d || !r.current.doll) return;
                    r.current.doll.avatar.root.scale.setScalar(scale);
                    r.current.doll.dual.root.scale.setScalar(scale);
                    r.current.shadow?.scale.setScalar(scale);
                    tryRender();
                }, [ready3d, scale]);

                useEffect(() => {
                    if (!ready3d || !r.current.doll) return;
                    const hp = 1 - crack / 100;
                    r.current.doll.stampMats.forEach((mat) => (mat.uniforms?.hp !== undefined) && (mat.uniforms.hp.value = hp));
                    tryRender();
                }, [ready3d, crack]);

                useEffect(() => {
                    if (!ready3d || !r.current.doll) return;
                    for (const m of r.current.doll.stampMats) m.uniforms.shellColor.value.set(eggColor);
                    for (const m of r.current.doll.handMats) m.uniforms.shellColor.value.set(eggColor);
                    tryRender();
                }, [ready3d, eggColor]);

                useEffect(() => {
                    if (!ready3d || !r.current.doll || !activatedSlots.stamp) return;
                    const item = itemsById.get(stampItem);
                    if (item) {
                        ensureStampTexture().then((tex) => {
                            if (!tex || !mounted3dRef.current || !r.current.doll || !slotsRef.current.stamp) return;
                            for (const m of r.current.doll.stampMats) m.uniforms.stampRect.value = stampRect(item.item_data.x, item.item_data.y);
                            applyPose(r.current.doll, pose);
                            tryRender();
                        });
                    }
                }, [ready3d, stampItem, activatedSlots.stamp]);

                useEffect(() => { if (ready3d && activatedSlots.primary) swapGun(primaryItems[selectedGunID], selectedGunID); }, [ready3d, activatedSlots.primary, primaryItems, selectedGunID]);
                useEffect(() => { if (ready3d && activatedSlots.secondary) swapGun(secondaryItem); }, [ready3d, activatedSlots.secondary, secondaryItem]);
                useEffect(() => { if (ready3d && activatedSlots.hat) swapHat(hatItem); }, [ready3d, activatedSlots.hat, hatItem]);
                useEffect(() => { if (ready3d && activatedSlots.grenade) swapGrenade(grenadeItem); }, [ready3d, activatedSlots.grenade, grenadeItem]);
                useEffect(() => { if (ready3d && activatedSlots.melee) swapMelee(meleeItem); }, [ready3d, activatedSlots.melee, meleeItem]);

                const slotForItem = (item) => {
                    if (!item) return null;
                    if (item.item_type_name === 'Hat') return 'hat';
                    if (item.item_type_name === 'Stamp') return 'stamp';
                    if (item.item_type_name === 'Primary') return 'primary';
                    if (item.item_type_name === 'Secondary') return 'secondary';
                    if (item.item_type_name === 'Grenade') return 'grenade';
                    if (item.item_type_name === 'Melee') return 'melee';
                    return null;
                };

                const isItemLoadedIn3d = (item) => {
                    const slot = slotForItem(item);
                    if (!slot || !activatedSlots[slot]) return false;
                    if (slot === 'hat') return item.id === hatItem;
                    if (slot === 'stamp') return item.id === stampItem;
                    if (slot === 'primary') return item.exclusive_for_class === selectedGunID && item.id === primaryItems[selectedGunID];
                    if (slot === 'secondary') return item.id === secondaryItem;
                    if (slot === 'grenade') return item.id === grenadeItem;
                    if (slot === 'melee') return item.id === meleeItem;
                    return false;
                };

                const selectAndActivateItem = (item) => {
                    const slot = slotForItem(item);
                    if (!slot) return;
                    const nextSlots = { ...slotsRef.current, [slot]: true };
                    slotsRef.current = nextSlots;
                    setActivatedSlots(nextSlots);
                    setPose(p => ({ ...p, [slot]: true }));
                    setSelectedPreviewItem(item);
                    setActive3d(true);
                    if (slot === 'hat') setHatItem(item.id);
                    else if (slot === 'stamp') setStampItem(item.id);
                    else if (slot === 'primary' && typeof item.exclusive_for_class === 'number') {
                        setSelectedGunID(item.exclusive_for_class);
                        setPrimaryItems(o => { const next = [...o]; next[item.exclusive_for_class] = item.id; return next; });
                    } else if (slot === 'secondary') setSecondaryItem(item.id);
                    else if (slot === 'grenade') setGrenadeItem(item.id);
                    else if (slot === 'melee') setMeleeItem(item.id);
                };

                const toggleItemSelection = (item) => {
                    const slot = slotForItem(item);
                    if (!slot) return;
                    if (isItemLoadedIn3d(item)) {
                        unloadSlot(slot);
                    } else {
                        selectAndActivateItem(item);
                    }
                };

                useEffect(() => {
                    const onMsg = (ev) => {
                        const d = ev && ev.data;
                        if (!d || typeof d !== 'object') return;
                        if (d.type === 'sh-photobooth:color' && d.color) setEggColor(d.color);
                        if (d.type === 'sh-photobooth:equip' && d.item) selectAndActivateItem(d.item);
                        if (d.type === 'sh-photobooth:unload') unloadAll3d();
                    };
                    const onHide = () => { if (document.hidden) unloadAll3d(); };
                    window.addEventListener('message', onMsg);
                    window.addEventListener('pagehide', unloadAll3d);
                    document.addEventListener('visibilitychange', onHide);
                    return () => {
                        window.removeEventListener('message', onMsg);
                        window.removeEventListener('pagehide', unloadAll3d);
                        document.removeEventListener('visibilitychange', onHide);
                    };
                }, []);

                useEffect(() => {
                    if (!ready3d || !r.current.doll) return;
                    applyPose(r.current.doll, pose);
                    tryRender();
                }, [ready3d, pose, primaryItems, selectedGunID, secondaryItem, hatItem, grenadeItem, meleeItem]);

                const takePhoto = () => {
                    const el = mountRef.current;
                    if (!el || !active3d) return;
                    const rendererCanvas = r.current.renderer?.domElement;
                    if (!rendererCanvas) return;
                    tryRender();
                    const w = rendererCanvas.width;
                    const h = rendererCanvas.height;
                    if (!w || !h) return;
                    const out = document.createElement('canvas');
                    out.width = w;
                    out.height = h;
                    const ctx = out.getContext('2d');
                    const bgImg = el.querySelector('.bg-layer img');
                    if (bgImg?.complete && bgImg.naturalWidth > 0) {
                        const iw = bgImg.naturalWidth, ih = bgImg.naturalHeight;
                        const cover = Math.max(w / iw, h / ih);
                        const sw = w / cover, sh = h / cover;
                        ctx.drawImage(bgImg, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, h);
                    }
                    ctx.drawImage(rendererCanvas, 0, 0);
                    out.toBlob(blob => {
                        if (!blob) return;
                        setPreviewURL(URL.createObjectURL(blob));
                        setPreviewBlob(blob);
                    }, 'image/png');
                };

                const poseRows = [
                    ['Primary', 'primary'], ['Secondary', 'secondary'], ['Hat', 'hat'],
                    ['Stamp', 'stamp'], ['Grenade', 'grenade'], ['Melee', 'melee']
                ];

                return html`
    <div class="app-row">
      <div class="panel left" style=${{ display: !isMobile || mobileView === 'sliders' ? '' : 'none' }}>
        <div>
          <div class="row-between">
            <span class="small">Egg Scale</span>
            <span class="small">${scale}x</span>
          </div>
          <input type="range" min="0.75" max="1.5" step="0.01" value=${scale}
            onInput=${e => setScale(+e.target.value)}
            onMouseUp=${() => isMobile && setMobileView('egg')} />
        </div>

        <div>
          <div class="row-between">
            <span class="small">Cracks</span>
            <span class="small">${crack}%</span>
          </div>
          <input type="range" min="0" max="100" value=${crack}
            onInput=${e => setCrack(+e.target.value)}
            onMouseUp=${() => isMobile && setMobileView('egg')} />
        </div>

        <div>
          <p class="small" style="margin-bottom:8px;margin-top:0px">Show/Hide</p>
          <div class="checklist">
            ${poseRows.map(([label, key]) => html`
              <div class="check-field" key=${label}>
                <span class="checkbox">
                  <input type="checkbox" id=${`cb-${label}`} checked=${activatedSlots[key] && pose[key]}
                    onChange=${e => {
                      const on = e.target.checked;
                      if (!on) {
                        unloadSlot(key);
                      } else {
                        const nextSlots = { ...slotsRef.current, [key]: true };
                        slotsRef.current = nextSlots;
                        setActivatedSlots(nextSlots);
                        setPose(p => ({ ...p, [key]: true }));
                        setActive3d(true);
                      }
                      if (isMobile) setMobileView('egg');
                    }} />
                  <span class="box"><${CheckIconSvg}/></span>
                </span>
                <label for=${`cb-${label}`}>${label}</label>
              </div>
            `)}
          </div>
        </div>

        <div>
          <p class="small" style="margin-bottom:8px;margin-top:0px">Background</p>
          <div class="select-wrap" ref=${bgWrapRef}>
            <button type="button" class="select-trigger" ref=${bgTriggerRef} aria-haspopup="listbox" aria-expanded=${bgOpen}
              onClick=${toggleBgMenu}>
              <span>${backgroundLabel}</span>
              <${ChevronDownSvg} class="chevron"/>
            </button>

            ${bgOpen && bgPos && html`
              <div class="select-content" role="listbox" style=${{
                            left: `${bgPos.left}px`, width: `${bgPos.width}px`,
                            top: bgPos.top !== undefined ? `${bgPos.top}px` : 'auto',
                            bottom: bgPos.bottom !== undefined ? `${bgPos.bottom}px` : 'auto',
                            maxHeight: `${bgPos.maxHeight}px`
                        }}>
                ${bgOptions.map(opt => html`
                  <div key=${opt.value} class=${`select-item${background === opt.value ? ' active' : ''}`} role="option"
                    aria-selected=${background === opt.value}
                    onClick=${() => chooseBackground(opt.value)}>
                    <span class="select-item-indicator">${background === opt.value ? html`<${CheckIconSvg}/>` : ''}</span>
                    <span>${opt.label}</span>
                  </div>
                `)}
              </div>
            `}
          </div>

          ${background === 'custom' && (backgroundName
                        ? html`
              <div class="upload-filled">
                <span>${backgroundName}</span>
                <span class="remove" onClick=${() => { setBackgroundName(''); setBackgroundURL(''); }}><${XIconSvg}/></span>
              </div>`
                        : html`
              <div class="upload-box" onClick=${() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    setBackgroundName(file.name);
                                    setBackgroundURL(o => { URL.revokeObjectURL(o); return URL.createObjectURL(file); });
                                    setMobileView('egg');
                                };
                                input.click();
                            }}>click to upload</div>`
                    )}
        </div>

        ${isMobile && html`<button class="btn btn-outline btn-block" onClick=${() => setMobileView('egg')}>back to egg</button>`}
      </div>

      <div class="stage" ref=${mountRef} style=${{ display: !isMobile || mobileView === 'egg' ? '' : 'none' }}>
        ${isMobile && html`<button class="btn btn-secondary btn-icon-lg mobile-toggle tl" style="display:flex" onClick=${() => setMobileView('sliders')}><${SlidersIcon}/></button>`}
        ${isMobile && html`<button class="btn btn-secondary btn-icon-lg mobile-toggle tr" style="display:flex" onClick=${() => setMobileView('items')}><${ShirtIconSvg}/></button>`}

        <div class="bg-layer">
          ${(background !== 'none' && (background !== 'custom' || backgroundURL)) && html`
            <img crossorigin="anonymous" src=${background === 'custom' ? backgroundURL : LOFT_URL + `/photobooth/backgrounds/${background}.webp`} />
          `}
        </div>

        ${!active3d && html`
          <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;max-width:360px;gap:12px;border-radius:12px;border:1px solid var(--border);background:rgba(16,16,20,0.88);backdrop-filter:blur(8px);">
            <div style="font-size:13px;font-weight:700;color:var(--foreground);">Picture Mode (0% 3D GPU)</div>
            <div style="font-size:12px;color:var(--muted-foreground);line-height:1.45;">
              Click any item to load its 3D model; click again to unload.
            </div>
            ${selectedPreviewItem && html`<img src=${LOFT_URL + `/items/${selectedPreviewItem.id}.png`} style="width:112px;height:112px;object-fit:contain;" />`}
          </div>
        `}

        ${active3d && html`
          <button type="button" class="btn btn-outline btn-sm"
            style="position:absolute;top:14px;right:14px;z-index:6;background:rgba(12,12,16,0.86);"
            onClick=${unloadAll3d}>Unload 3D / Back to Pictures</button>
        `}

        ${active3d && loadingLabel && html`
          <div style="position:absolute;top:14px;left:50%;transform:translateX(-50%);z-index:5;padding:6px 12px;border-radius:999px;background:rgba(12,12,16,0.88);border:1px solid var(--border);font-size:11px;color:var(--foreground);">
            ${loadingLabel}
          </div>
        `}

        <div class="overlay-stack">
          <div class="overlay-row gun-row">
            ${GUN_PATHS.map((path, idx) => html`
              <svg key=${idx} viewBox="0 0 106 106" xmlns="http://www.w3.org/2000/svg"
                fill=${selectedGunID == idx ? 'var(--blue)' : 'var(--foreground)'}
                onClick=${() => setSelectedGunID(idx)}>
                <path d=${path} />
              </svg>
            `)}
          </div>

          <div class="overlay-row color-row">
            ${EGG_COLORS.map(c => html`
              <svg key=${c} xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill=${c} onClick=${() => { setEggColor(c); }}>
                <path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12Z" />
              </svg>
            `)}
          </div>
        </div>
      </div>

      <div class="panel right" style=${{ display: !isMobile || mobileView === 'items' ? '' : 'none' }}>
        <div class="tabs-row">
          ${Object.entries(ITEM_TABS).map(([tabName, path]) => html`
            <button key=${tabName} class=${`btn btn-icon-lg ${itemTab === tabName ? 'btn-secondary' : 'btn-outline'}`}
              onClick=${() => { setItemTab(tabName); setSearchQuery(''); hideTip(); }}>
              <svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor"><path d=${path} /></svg>
            </button>
          `)}
        </div>

        <div class="search-wrap">
          <${SearchIconFull}/>
          <input type="search" placeholder="Search Items..." value=${searchQuery} onInput=${e => setSearchQuery(e.target.value)} />
        </div>

        <div class="item-grid" ref=${itemGridRef} onScroll=${hideTip}>
          ${itemTab === 'Hat' && html`<span class="hat-note">bug reports for mispositioned hats are accepted only if at least half of the hat is hidden.</span>`}

          ${visibleItems.map(item => {
            const loaded = isItemLoadedIn3d(item);
            return html`
              <${CompressedThumb} key=${item.id} url=${LOFT_URL + `/items/${item.id}.png`}
                className="item-thumb"
                style=${{
                  padding: item.item_type_name === 'Stamp' ? '16px' : item.item_type_name === 'Grenade' ? '12px' : item.item_type_name === 'Melee' ? '8px' : '4px',
                  borderColor: loaded ? 'var(--blue)' : undefined,
                  boxShadow: loaded ? '0 0 0 1px var(--blue)' : undefined
                }}
                onMouseEnter=${e => showTip(e, `${item.name} #${item.id}${loaded ? ' (Loaded — Click to Unload)' : ' (Picture — Click for 3D)'}`)}
                onMouseLeave=${hideTip}
                onClick=${() => {
                  toggleItemSelection(item);
                  hideTip();
                  setMobileView('egg');
                }} />
            `;
          })}
        </div>

        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="btn btn-default btn-block" disabled=${!active3d} onClick=${takePhoto}>${active3d ? 'take photo' : 'select an item for 3d'}</button>
          ${isMobile && html`<button class="btn btn-outline btn-block" onClick=${() => setMobileView('egg')}>back to egg</button>`}
        </div>
      </div>
    </div>

    <dialog ref=${dialogRef} onClose=${() => { URL.revokeObjectURL(previewURL); setPreviewURL(''); }}>
      <button class="dialog-close" onClick=${() => dialogRef.current?.close()}><${XIconSvg}/></button>
      <p class="dialog-title">photo snapped!</p>
      <p class="dialog-desc">you can export it below:</p>

      <div class="dialog-img-wrap">${previewURL && html`<img src=${previewURL} />`}</div>

      <div class="dialog-actions">
        <button class="btn btn-destructive btn-sm" onClick=${() => dialogRef.current?.close()}>discard</button>
        <div class="right">
          <button class="btn btn-default btn-sm" onClick=${() => { if (previewBlob) navigator.clipboard.write([new ClipboardItem({ [previewBlob.type]: previewBlob })]); }}>copy image</button>
          <button class="btn btn-default btn-sm" onClick=${() => {
                        const a = document.createElement('a');
                        a.href = previewURL;
                        a.download = `solas-photobooth-${Date.now()}.png`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }}>download image</button>
        </div>
      </div>
    </dialog>

    ${hoverTip && html`
      <div class="tooltip-float" style=${{ left: `${hoverTip.x}px`, top: `${hoverTip.y}px` }}>
        ${hoverTip.text}
        <span class="tooltip-arrow"></span>
      </div>
    `}
  `;
            }

            render(html`<${App} />`, document.getElementById('app'));

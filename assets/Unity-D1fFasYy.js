import{t as e}from"./CodeBlock-CvVUxFCj.js";import{$t as t}from"./index-Bx0Sason.js";var n=t(),r=[[`CSS variables (--gz-*)`,`USS variables, same names. Generate a tokens.uss from tokens.json.`],[`.gz-button, .gz-button--primary`,`Same USS class names on VisualElements.`],[`:hover :active :focus :disabled`,`USS pseudo-classes of the same name; :checked for Toggle.`],[`[data-state] from Radix`,`Add or remove a class from C# (e.g. .is-checked).`],[`box-shadow, gradients`,`Not in USS. Use 9-slice sprites (-unity-slice-*) of each block, or draw with Painter2D.`],[`::before glint`,`A child VisualElement.`],[`color-mix(), filter`,`Pre-compute the colours as extra tokens.`],[`transition`,`Supported. Use ease-out-back for --gz-motion-ease-bounce.`],[`@keyframes`,`Not in USS. Drive with experimental.animation or a small tween in C#.`],[`@font-face`,`Create a Font Asset from the same TTF files.`]];function i(){return n.jsxs(`article`,{children:[n.jsx(`h1`,{className:`doc-h1`,children:`Unity UI Toolkit`}),n.jsx(`p`,{className:`doc-lead`,children:`The structure is built to port to Unity UI Toolkit (USS): the same tokens, the same class names. Here is what carries over and what needs another route.`}),n.jsx(`div`,{className:`doc-table-wrap mt-6`,children:n.jsxs(`table`,{className:`doc-table`,children:[n.jsx(`thead`,{children:n.jsxs(`tr`,{children:[n.jsx(`th`,{children:`Web`}),n.jsx(`th`,{children:`Unity (USS)`})]})}),n.jsx(`tbody`,{children:r.map(([e,t])=>n.jsxs(`tr`,{children:[n.jsx(`td`,{children:n.jsx(`code`,{children:e})}),n.jsx(`td`,{children:t})]},e))})]})}),n.jsx(`h2`,{className:`doc-h2`,children:`Example`}),n.jsx(e,{title:`Button.uss`,code:`:root {
  --gz-primary: #B04A2C;
  --gz-outline: #5A3A28;
  --gz-radius-md: 12px;
}

.gz-button {
  border-width: 3px;
  border-color: var(--gz-outline);
  border-radius: var(--gz-radius-md);
  min-height: 48px;
  /* face, rim, wall and contact shadow come from a 9-slice sprite */
  background-image: url("project://database/Assets/UI/button-primary.png");
  -unity-slice-left: 16; -unity-slice-right: 16;
  -unity-slice-top: 12; -unity-slice-bottom: 18;
  transition: translate 140ms ease-out-back;
}

.gz-button:hover { translate: 0 -2px; }
.gz-button:active { translate: 0 6px; }`}),n.jsx(`p`,{className:`doc-p mt-4`,children:`Tip: the 9-slice sprites can be captured from this site with a headless browser, one per variant and state, so the game and the web stay identical.`})]})}export{i as Unity};
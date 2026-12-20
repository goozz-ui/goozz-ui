# Goozz Studio

Interactive theme & component builder

Choose a starter, tune palette, material and layout tokens, arrange blocks and export a working React component.

## Templates

Each starter keeps its edits until reload

## Live preview

villageplasticFill

## Theme builder

Controls update the preview and exported CSS live

PaletteMaterialPrimary `#B04A2C`#B04A2CPreview widthRadius `12px`Spacing `16px`

CompactReduce motionSoundHaptics

## Compose

Click to append or drag a control onto a row

Badge

Card

Button

## Typography, elevation and motion

Fine-tune base scale overrides

Body type `16px`ElevationTransition `220ms`

## Export

[Open Motion Studio →](https://www.goozz.io/docs/motion/#studio)

[App.tsx](data:text/plain;charset=utf-8,import%20%7B%20useState%2C%20type%20CSSProperties%20%7D%20from%20%22react%22%3B%0Aimport%20%7B%20GoozzProvider%2C%20Stack%2C%20Button%2C%20Card%2C%20Badge%2C%20Input%20%7D%20from%20%22%40goozz-ui%2Fui%22%3B%0Aimport%20%22%40goozz-ui%2Fui%2Fstyles.css%22%3B%0Aimport%20%22%40goozz-ui%2Fui%2Fpaper.css%22%3B%0A%0Aexport%20default%20function%20App()%20%7B%0A%20%20const%20%5Bitems%2C%20setItems%5D%20%3D%20useState%3Cstring%5B%5D%3E(%5B%5D)%3B%0A%20%20function%20add(form%3A%20HTMLFormElement)%20%7B%0A%20%20%20%20const%20entry%20%3D%20%221%22%3B%0A%20%20%20%20if%20(entry)%20setItems(%5B...items%2C%20entry%5D)%3B%0A%20%20%20%20form.reset()%3B%0A%20%20%7D%0A%20%20return%20%3CGoozzProvider%20%7B...%7B%22palette%22%3A%22village%22%2C%22material%22%3A%22plastic%22%2C%22density%22%3A%22comfortable%22%2C%22motion%22%3A%22system%22%2C%22sound%22%3Afalse%2C%22haptics%22%3Afalse%2C%22gamepad%22%3Atrue%7D%20as%20const%7D%20style%3D%7B%7B%22--gz-primary%22%3A%22%23B04A2C%22%2C%22--gz-primary-text%22%3A%22%23ffffff%22%2C%22--gz-radius-md%22%3A%2212px%22%2C%22--gz-space-4%22%3A%2216px%22%7D%20as%20CSSProperties%7D%3E%0A%20%20%20%20%3CStack%20asChild%3E%3Cform%20onSubmit%3D%7Bevent%20%3D%3E%20%7B%20event.preventDefault()%3B%20add(event.currentTarget)%3B%20%7D%7D%3E%0A%20%20%20%20%20%20%3CBadge%3E%7B%22Spring%20market%22%7D%3C%2FBadge%3E%0A%20%20%20%20%20%20%3CCard%3E%7B%22Carrot%20seeds%20%C2%B7%2020%20coins%22%7D%3C%2FCard%3E%0A%20%20%20%20%20%20%3CButton%20type%3D%22submit%22%3E%7B%22Add%20to%20basket%22%7D%3C%2FButton%3E%0A%20%20%20%20%20%20%3Coutput%3EBasket%3A%20%7Bitems.length%7D%3C%2Foutput%3E%0A%20%20%20%20%3C%2Fform%3E%3C%2FStack%3E%0A%20%20%3C%2FGoozzProvider%3E%3B%0A%7D)[theme.css](data:text/plain;charset=utf-8,.my-theme%20%7B%0A%20%20--gz-primary%3A%20%23B04A2C%3B%0A%20%20--gz-primary-text%3A%20%23ffffff%3B%0A%20%20--gz-radius-md%3A%2012px%3B%0A%20%20--gz-space-4%3A%2016px%3B%0A%7D)[theme.ts](data:text/plain;charset=utf-8,export%20const%20theme%20%3D%20%7B%0A%20%20%22palette%22%3A%20%22village%22%2C%0A%20%20%22material%22%3A%20%22plastic%22%2C%0A%20%20%22density%22%3A%20%22comfortable%22%2C%0A%20%20%22motion%22%3A%20%22system%22%2C%0A%20%20%22sound%22%3A%20false%2C%0A%20%20%22haptics%22%3A%20false%2C%0A%20%20%22gamepad%22%3A%20true%2C%0A%20%20%22vars%22%3A%20%7B%0A%20%20%20%20%22--gz-primary%22%3A%20%22%23B04A2C%22%2C%0A%20%20%20%20%22--gz-primary-text%22%3A%20%22%23ffffff%22%2C%0A%20%20%20%20%22--gz-radius-md%22%3A%20%2212px%22%2C%0A%20%20%20%20%22--gz-space-4%22%3A%20%2216px%22%0A%20%20%7D%0A%7D%20as%20const%3B%0A)[theme.json](data:text/plain;charset=utf-8,%7B%0A%20%20%22palette%22%3A%20%22village%22%2C%0A%20%20%22material%22%3A%20%22plastic%22%2C%0A%20%20%22density%22%3A%20%22comfortable%22%2C%0A%20%20%22motion%22%3A%20%22system%22%2C%0A%20%20%22sound%22%3A%20false%2C%0A%20%20%22haptics%22%3A%20false%2C%0A%20%20%22gamepad%22%3A%20true%2C%0A%20%20%22vars%22%3A%20%7B%0A%20%20%20%20%22--gz-primary%22%3A%20%22%23B04A2C%22%2C%0A%20%20%20%20%22--gz-primary-text%22%3A%20%22%23ffffff%22%2C%0A%20%20%20%20%22--gz-radius-md%22%3A%20%2212px%22%2C%0A%20%20%20%20%22--gz-space-4%22%3A%20%2216px%22%0A%20%20%7D%0A%7D)

App.tsx:

```tsx
import { useState, type CSSProperties } from "react";
import { GoozzProvider, Stack, Button, Card, Badge, Input } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/paper.css";

export default function App() {
  const [items, setItems] = useState<string[]>([]);
  function add(form: HTMLFormElement) {
    const entry = "1";
    if (entry) setItems([...items, entry]);
    form.reset();
  }
  return <GoozzProvider {...{"palette":"village","material":"plastic","density":"comfortable","motion":"system","sound":false,"haptics":false,"gamepad":true} as const} style={{"--gz-primary":"#B04A2C","--gz-primary-text":"#ffffff","--gz-radius-md":"12px","--gz-space-4":"16px"} as CSSProperties}>
    <Stack asChild><form onSubmit={event => { event.preventDefault(); add(event.currentTarget); }}>
      <Badge>{"Spring market"}</Badge>
      <Card>{"Carrot seeds · 20 coins"}</Card>
      <Button type="submit">{"Add to basket"}</Button>
      <output>Basket: {items.length}</output>
    </form></Stack>
  </GoozzProvider>;
}
```

theme.css:

```css
.my-theme {
  --gz-primary: #B04A2C;
  --gz-primary-text: #ffffff;
  --gz-radius-md: 12px;
  --gz-space-4: 16px;
}
```

Docs: https://www.goozz.io/docs/studio/

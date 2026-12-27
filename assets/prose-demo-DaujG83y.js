var e=`import { Prose } from "@/components/ui/prose";

export default function ProseDemo() {
  return (
    <Prose className="w-full">
      <h2>A slow loaf for a quiet Sunday</h2>
      <p>This is a sample article. Mix in the evening, let the dough rest overnight, and bake while the kettle is on. The <a href="#starter">starter</a> does most of the work.</p>
      <h3>What you need</h3>
      <ul>
        <li>Flour, water and salt</li>
        <li>A spoon of starter
          <ul>
            <li>fed the same morning</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>Mix until no dry flour is left.</li>
        <li>Fold twice, an hour apart.</li>
        <li>Bake in a covered pot.</li>
      </ol>
      <blockquote><p>Sample quote: the crust is ready when it sings.</p></blockquote>
      <h4>Scaling the recipe</h4>
      <p>A small helper, with <code>grams</code> as the unit. It also reads a very long word without breaking the page: overnightcoldfermentedcountrysourdoughwithtoastedsesame.</p>
      <pre tabIndex={0}><code>{\`const water = (flour: number, hydration = 0.72) => Math.round(flour * hydration); // grams\`}</code></pre>
      <table>
        <thead><tr><th>Ingredient</th><th>Small</th><th>Large</th></tr></thead>
        <tbody>
          <tr><td>Flour</td><td>250 g</td><td>500 g</td></tr>
          <tr><td>Water</td><td>180 g</td><td>360 g</td></tr>
          <tr><td>Salt</td><td>5 g</td><td>10 g</td></tr>
        </tbody>
      </table>
      <img src={\`\${import.meta.env.BASE_URL}art/game/forest-path.webp\`} alt="A path between trees" />
      <hr />
      <h3>Before you start</h3>
      <p>No starter yet? Flour and water, a jar, and five days of patience make one.</p>
    </Prose>
  );
}
`;export{e as default};
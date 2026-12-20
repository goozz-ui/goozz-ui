import { NavIcon } from "../site/nav-icons";
import { useState } from "react";
import { Chart } from "@/components/ui/dashboard";
import { BusinessDemo } from "../examples/business";
import { CodeBlock } from "../site/CodeBlock";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { products } from "../content";
import { Link, withBase } from "../site/router";
import { MaterialsSection } from "./home/MaterialsSection";
import { IconsSection } from "./home/IconsSection";
import { UseApp, UseGame, Use3d, UseXr } from "./home/UseSections";

function Revenue() {
  const [quarter,setQuarter] = useState(0);
  const data = quarter ? [14,19,24] : [18,26,32];
  const months = quarter ? ["Jan","Feb","Mar"] : ["Apr","May","Jun"];
  return <section className="business-report" aria-label="Sample revenue">
    <div className="home-cta">
      {["Q2","Q1"].map((q,i)=><Button key={q} size="sm" variant={quarter===i?"default":"outline"} aria-pressed={quarter===i} onClick={()=>setQuarter(i)}>{q}</Button>)}
    </div>
    <p>Revenue · sample data</p>
    <output className="home-h2">${data.reduce((sum,n)=>sum+n,0)},000</output>
    <Chart label="Monthly revenue" data={months.map((label,i)=>({label,value:data[i]}))} formatValue={n=>"$"+n+"k"}/>
  </section>;
}

export default function Products({path}: {path:string}) {
  const product = products.find(p=>p.path===path)!;
  const business = path==="/business";
  return <TooltipProvider>
    <div className="home" {...(business ? {"data-material":"business","data-font":"sans"} : {})}>
      <section className="home-hero">
        <div className="home-hero__copy">
          <h1 className="home-title">{product.title}</h1>
          <p className="home-kit__eyebrow"><NavIcon name={product.icon} size={22}/> {product.focus}</p>
          <p className="home-lead">{product.description}</p>
          <div className="home-cta">
            <Button asChild size="lg"><a href="#try"><NavIcon name="Play"/>{business?"Try the workspace":"Try "+product.title}</a></Button>
            <Button asChild size="lg" variant="outline"><Link to={product.docs}><NavIcon name="FileText"/>Read the docs</Link></Button>
          </div>
        </div>
        {business ? <Revenue/> : <img className="kit-cover" src={withBase(product.cover)} alt={product.alt} />}
      </section>
      <section id="try" className="home-section">
        <h2 className="home-h2">{product.demo}</h2>
        <div className="home-uses">
          {business ? <BusinessDemo/> : path==="/core-ui" ? <UseApp /> : path==="/game-kit" ? <UseGame /> : <><Use3d /><UseXr /></>}
        </div>
      </section>
      {business && <section className="home-section">
        <h2 className="home-h2">Use the Business preset</h2>
        <p className="home-p">Load the styles and fonts once. Apply this preset to one workspace to keep the rest of your app unchanged.</p>
        <CodeBlock title="Workspace.tsx" code={`import { GoozzProvider } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";

<GoozzProvider material="business" data-font="sans" palette="river">
  {/* Your workspace */}
</GoozzProvider>`}/>
        <div className="home-use__links"><Link to="/docs/components/dashboard"><NavIcon name="LayoutDashboard"/> Dashboard</Link><Link to="/docs/components/data-table"><NavIcon name="Table"/> Data table</Link><Link to="/docs/components/app-shell"><NavIcon name="PanelLeft"/> App shell</Link></div>
      </section>}
      {path==="/core-ui" && <><MaterialsSection /><IconsSection /></>}
      <div className="home-cta">
        <Button asChild><Link to={product.next}><NavIcon name={product.icon}/>{product.action}</Link></Button>
        <Button asChild variant="outline"><Link to="/showcase"><NavIcon name="Sparkles"/>Explore the showcase</Link></Button>
      </div>
    </div>
  </TooltipProvider>;
}

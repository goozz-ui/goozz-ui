import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";var t=e({default:()=>n}),n=`import { useState, useRef, useEffect } from "react";
import {
  Badge, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Button, Card, CardTitle, Chart, CloseGlyph, CommandPalette, DataTable, DataTableColumnHeader, GoozzProvider,
  IconAction, Inline, Input, Label, MotionNumber, OpenGlyph, Stack, facetFilter,
} from "@/index";

const EditIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const reports = [
  { quarter: "Q2", months: ["Apr", "May", "Jun"], subscriptions: [12, 18, 23], services: [6, 8, 9] },
  { quarter: "Q1", months: ["Jan", "Feb", "Mar"], subscriptions: [10, 13, 16], services: [4, 6, 8] },
];

export function Revenue() {
  const [quarter, setQuarter] = useState(0);
  const [month, setMonth] = useState<number | null>(null);
  const report = reports[quarter];
  const data = report.months.map((label,i) => ({label, value: report.subscriptions[i]+report.services[i]}));
  return <Card aria-label="Sample revenue" className="business-report" style={{padding:"var(--gz-space-5)",minWidth:0}}>
    <Inline>{reports.map((r,i)=><Button key={r.quarter} size="sm" variant={quarter===i?"default":"outline"}
      aria-pressed={quarter===i} onClick={()=>{setQuarter(i);setMonth(null)}}>{r.quarter}</Button>)}</Inline>
    <span>Revenue · sample data</span>
    <output style={{fontSize:"2rem"}}><MotionNumber value={data.reduce((sum,n)=>sum+n.value,0)} formatValue={n=>"$"+Math.round(n)+",000"}/></output>
    <Chart label="Monthly revenue" data={data} formatValue={n=>"$"+n+"k"}/>
    <Inline aria-label="Revenue breakdown">{data.map((d,i)=>
      <Button key={d.label} size="sm" variant="outline" aria-pressed={month===i}
        onClick={()=>setMonth(month===i?null:i)}>{d.label}</Button>)}</Inline>
    <div role="status">{month===null ? "Choose a month to see revenue by source." :
      report.months[month]+" · Subscriptions $"+report.subscriptions[month]+"k · Services $"+report.services[month]+"k"}</div>
  </Card>;
}

const templates = {
  CRM: {title:"Customer accounts", entity:"account", name:"Company", owner:"Owner", amount:"Seats", action:"Renew", done:"Renewed",
    records:[["Juniper Studio","Minh",48],["Harbour Books","An",12],["Orchid Labs","Linh",96]]},
  Admin: {title:"Team access", entity:"user", name:"Email", owner:"Team", amount:"Licenses", action:"Suspend", done:"Suspended",
    records:[["alex@example.com","Design",2],["mai@example.com","Sales",3],["kim@example.com","Engineering",1]]},
  Operations: {title:"Dispatch queue", entity:"order", name:"Order ID", owner:"Warehouse", amount:"Units", action:"Ship", done:"Shipped",
    records:[["ORD-183","East",18],["ORD-184","West",9],["ORD-185","East",32]]},
  Analytics: {title:"Reporting schedule", entity:"report", name:"Report", owner:"Analyst", amount:"Recipients", action:"Publish", done:"Published",
    records:[["Quarterly revenue","Mai",8],["Acquisition","Jordan",4],["Retention","Mai",12]]},
} as const;
export type Template = keyof typeof templates;
export type Settings = { template: Template; palette: "river"|"lantern"|"village"; compact:boolean; pageSize:number };
const normalize = (value:string) => value.trim().normalize("NFKC").replace(/\\s+/g," ").toLowerCase();
type Row = {name:string;owner:string;amount:number;done:boolean};
function seed(template: Template): Row[] {
  return templates[template].records.map(([name,owner,amount],index)=>({name,owner,amount,done:index===2}));
}

export function BusinessDemo({template="CRM", pageSize=10}:{template?:Template;pageSize?:number}) {
  const t = templates[template];
  const [rows,setRows] = useState(()=>seed(template));
  const [message,setMessage] = useState("");
  const [error,setError] = useState("");
  const [owner,setOwner] = useState("");
  const [stage,setStage] = useState("All");
  const [minimum,setMinimum] = useState("");
  const [editing,edit] = useState("");
  const [detail,setDetail] = useState<Row | null>(null);
  type Filter = {owner:string;stage:string;minimum:string};
  const [saved,remember] = useState<Filter[]>([]);
  const storageKey = "goozz:business:filters:v1:"+template;
  useEffect(()=>{
    try {
      const data = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
      remember(Array.isArray(data) ? data.filter(v=>v && typeof v.owner==="string" &&
        typeof v.minimum==="string" && Number.isFinite(Number(v.minimum)) &&
        ["All","Pending",t.done].includes(v.stage)) : []);
    } catch { remember([]); }
  },[storageKey,t.done]);
  function setSaved(next:Filter[]) {
    remember(next);
    try {
      if (next.length) sessionStorage.setItem(storageKey, JSON.stringify(next));
      else sessionStorage.removeItem(storageKey);
    } catch { setMessage("· Filter changes only apply until reload"); }
  }
  const [grouped,group] = useState(false);
  const [view,setView] = useState("ready");
  const [revision,refresh] = useState(0);
  const [narrow,setNarrow] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(()=>{
    const observer=new ResizeObserver(([entry])=>setNarrow(entry.contentRect.width<540));
    observer.observe(board.current!);
    return ()=>observer.disconnect();
  },[]);
  function reveal() {
    edit(""); setDetail(null); setOwner(""); setStage("All"); setMinimum(""); setView("ready");
    refresh(value=>value+1);
  }
  const visible = rows.filter(row=>(!owner || owner===row.owner) && row.amount>=Number(minimum)
    && (stage==="All" || row.done===(stage===t.done)));
  const field = {display:"grid",gap:4,flex:"1 1 140px",minWidth:0};
  const select = {minWidth:0,width:"100%",font:"inherit",color:"inherit",backgroundColor:"var(--gz-surface)",border:"1px solid var(--gz-business-line, currentColor)",borderRadius:6,minHeight:44,padding:"6px 32px 6px 10px"};
  return <Card style={{minWidth:0,width:"100%",padding:"var(--gz-space-5)",fontVariantNumeric:"tabular-nums"}}>
    <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:12}}>
      <CardTitle>{t.title}</CardTitle>
      <CommandPalette trigger={<Button variant="outline" size="sm">Commands</Button>} commands={[
        {id:"clear",label:"Clear filters",onSelect:reveal},
        {id:"pending",label:"Show pending",onSelect:()=>{reveal();setStage("Pending")}},
        {id:"done",label:"Show "+t.done,onSelect:()=>{reveal();setStage(t.done)}},
      ]}/>
    </div>
    <p style={{margin:0,fontSize:13.5,color:"var(--gz-text-muted)"}}>Sample data only. Reloading resets records. Saved filters stay in this tab.</p>
    <p role="status" style={{margin:0,fontSize:14,fontWeight:600}}>{rows.length} {t.entity}s · {rows.reduce((sum,row)=>sum+row.amount,0)} {t.amount.toLowerCase()} {message}</p>
    <form ref={form} style={{display:"flex",flexWrap:"wrap",alignItems:"end",gap:12}} onSubmit={event=>{
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const name=String(data.get("name")).trim(), person=String(data.get("owner")).trim();
      if(rows.some(row=>normalize(row.name)===normalize(name))){
        setError(t.name+" already exists. Choose a different value.");
        event.currentTarget.querySelector("input")?.focus();
        return;
      }
      setRows([{name,owner:person,amount:Number(data.get("seats")),done:false},...rows]);
      setMessage("· Added "+name); setError(""); reveal(); event.currentTarget.reset();
    }}>
      <Label style={field}>{t.name}<Input name="name" type={template==="Admin"?"email":"text"} required pattern=".*\\S.*" maxLength={60}
        aria-invalid={!!error} onChange={()=>setError("")}/></Label>
      <Label style={field}>{t.owner}<Input name="owner" required pattern=".*\\S.*" maxLength={40}/></Label>
      <Label style={field}>{t.amount}<Input name="seats" type="number" min={1} max={9999} required defaultValue={1}/></Label>
      <Button type="submit">Add {t.entity}</Button>
    </form>
    {error && <p role="alert">{error}</p>}
    <details>
      <summary style={{cursor:"pointer",lineHeight:"44px",fontWeight:600,fontSize:14,color:"var(--gz-text-muted)"}}>Advanced filters {owner||stage!=="All"||minimum?"· active":""}</summary>
      <div style={{display:"grid",gap:12,paddingTop:8}}>
        <Inline>
          <Label style={field}>Filter by {t.owner}
            <select style={select} value={owner} onChange={e=>setOwner(e.target.value)}>
              <option value="">Everyone</option>
              {[...new Set([...rows.map(row=>row.owner),owner].filter(Boolean))].map(value=><option key={value}>{value}</option>)}
            </select>
          </Label>
          <Label style={field}>Status<select style={select} value={stage} onChange={e=>setStage(e.target.value)}>
            {["All","Pending",t.done].map(s=><option key={s}>{s}</option>)}
          </select></Label>
          <Label style={field}>Minimum {t.amount}<Input type="number" min={0} value={minimum} onChange={e=>setMinimum(e.target.value)}/></Label>
        </Inline>
        <Inline>
          <Button size="sm" variant="outline" onClick={()=>{
            if (!saved.some(v=>v.owner===owner && v.minimum===minimum && v.stage===stage))
              setSaved([...saved,{owner,minimum,stage}]);
          }}>Save filters</Button>
          <Button size="sm" variant="outline" aria-pressed={grouped} onClick={()=>group(!grouped)}>Group by {t.owner}</Button>
        </Inline>
        {saved.map((v,i)=><Inline key={JSON.stringify(v)}>
          <Button size="sm" variant="ghost" onClick={()=>{
            setOwner(v.owner);setMinimum(v.minimum);setStage(v.stage);refresh(x=>x+1);
          }}>{v.owner || "Everyone"} · {v.stage} · ≥ {v.minimum || "0"}</Button>
          <Button size="sm" variant="outline" aria-label={"Remove filter set "+(i+1)} onClick={()=>setSaved(saved.filter(item=>item!==v))}>Remove</Button>
        </Inline>)}
        {grouped && <ul aria-label={"Totals by "+t.owner}>{[...new Set(visible.map(row=>row.owner))].map(person=>{
          const members=visible.filter(row=>row.owner===person);
          return <li key={person}>{person} · {members.length} {members.length===1?"record":"records"} · {members.reduce((sum,row)=>sum+row.amount,0)} {t.amount.toLowerCase()}</li>;
        })}</ul>}
      </div>
    </details>
    <div style={{display:"flex",flexWrap:"wrap",alignItems:"flex-end",justifyContent:"space-between",gap:12}}>
      <Inline>
        <Button size="sm" variant="outline" onClick={reveal}>Clear filters</Button>
        <Button size="sm" variant="outline" onClick={()=>{
          if(!window.confirm("Replace your edits with the original sample records?"))return;
          setSaved([]);setRows(seed(template)); setError(""); setMessage("· Reset"); form.current?.reset(); reveal();
        }}>Reset sample</Button>
      </Inline>
      <Label style={{display:"grid",gap:4,width:"min(100%, 168px)"}}>Table state<select style={select} value={view} onChange={e=>setView(e.target.value)}>
        {["ready","loading","empty","error"].map(s=><option key={s}>{s}</option>)}
      </select></Label>
    </div>
    <div ref={board} style={{minWidth:0}}>
      {detail ? (
        <div style={{display:"grid",gap:16}}>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><button type="button" onClick={()=>setDetail(null)}>{t.title}</button></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator/>
              <BreadcrumbItem><BreadcrumbPage>{detail.name}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:10}}>
            <strong style={{fontSize:18}}>{detail.name}</strong>
            <Badge variant={detail.done ? (template==="Admin" ? "destructive" : "success") : "secondary"}>{detail.done?t.done:"Pending"}</Badge>
          </div>
          <dl style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(140px, 1fr))",gap:12,margin:0,padding:16,borderRadius:8,border:"1px solid var(--gz-business-line, currentColor)",background:"var(--gz-surface)"}}>
            <div><dt style={{fontSize:12,color:"var(--gz-text-muted)"}}>{t.owner}</dt><dd style={{margin:"4px 0 0",fontWeight:600}}>{detail.owner}</dd></div>
            <div><dt style={{fontSize:12,color:"var(--gz-text-muted)"}}>{t.amount}</dt><dd style={{margin:"4px 0 0",fontWeight:600}}>{detail.amount}</dd></div>
            <div><dt style={{fontSize:12,color:"var(--gz-text-muted)"}}>Status</dt><dd style={{margin:"4px 0 0",fontWeight:600}}>{detail.done?t.done:"Pending"}</dd></div>
          </dl>
          <div><Button size="sm" variant="outline" onClick={()=>setDetail(null)}>Back to {t.title.toLowerCase()}</Button></div>
        </div>
      ) : (
      <DataTable<Row> resizable={!narrow} key={revision+"-"+pageSize+"-"+view} aria-label={t.title} getRowId={row=>"record:"+row.name}
        pin={narrow ? undefined : { left: ["name"], right: ["actions"] }}
        facets={[{ column: "status", title: "Status" }, { column: "owner", title: t.owner }]}
        onRowClick={setDetail}
        pageSizes={[pageSize,pageSize*2,pageSize*5]} data={view==="ready"?visible:[]}
        status={view==="error"||view==="loading"?view:"ready"} onRetry={()=>setView("ready")}
        labels={{ searchPlaceholder: "Search records" }} emptyText={<span>No records. <Button variant="outline" onClick={reveal}>Show records</Button></span>}
        bulkActions={(selected,clear)=>{
          function update(done:boolean){
            const names=new Set(selected.map(row=>row.name));
            setRows(rows.map(row=>names.has(row.name)?{...row,done}:row));
            setMessage("· Updated "+names.size); clear();
          }
          return <Inline><Button size="sm" onClick={()=>update(true)}>{t.action}</Button>
            <Button size="sm" variant="outline" onClick={()=>update(false)}>Reopen</Button></Inline>;
        }}
        columns={[
          {accessorKey:"name",meta:{title:t.name,skeleton:"150px"},size:260,minSize:200,enableHiding:false,header:({column})=><DataTableColumnHeader column={column} title={t.name}/>,
            cell:({row})=><div style={{display:"grid",gap:4,whiteSpace:"normal",overflowWrap:"anywhere"}}>
              <strong>{row.original.name}</strong>
              {editing===row.original.name && <form style={{display:"flex",flexWrap:"wrap",gap:4}} onSubmit={e=>{
                e.preventDefault();
                const amount=Number(new FormData(e.currentTarget).get("amount"));
                setRows(rows.map(record=>record===row.original?{...record,amount}:record));
                edit("");setMessage("· Updated "+row.original.name);
              }}>
                <Input style={{width:"6em"}} aria-label={t.amount+" for "+row.original.name} name="amount" type="number" min={1} max={9999} required defaultValue={row.original.amount}/>
                <Button type="submit" variant="outline" size="sm" aria-label={"Update "+row.original.name}>Update</Button>
              </form>}
              {narrow && <div style={{fontSize:13,color:"var(--gz-text-muted)"}}>{row.original.owner} · {row.original.amount} {row.original.amount===1?t.amount.toLowerCase().slice(0,-1):t.amount.toLowerCase()} · {row.original.done?t.done:"Pending"}</div>}
            </div>},
          {accessorKey:"owner",minSize:120,filterFn:facetFilter as never,header:({column})=><DataTableColumnHeader column={column} title={t.owner}/>,meta:{title:t.owner,skeleton:"72px"}},
          {accessorKey:"amount",minSize:120,header:({column})=><DataTableColumnHeader column={column} title={t.amount}/>,meta:{title:t.amount,align:"end",skeleton:"48px"}},
          {id:"status",minSize:120,accessorFn:row=>row.done?t.done:"Pending",filterFn:facetFilter as never,header:({column})=><DataTableColumnHeader column={column} title="Status"/>,meta:{title:"Status",skeleton:"76px"},
            cell:({row})=><Badge variant={row.original.done ? (template==="Admin" ? "destructive" : "success") : "secondary"}>{row.original.done?t.done:"Pending"}</Badge>},
          {id:"actions",size:88,enableSorting:false,enableHiding:false,enableResizing:false,meta:{title:"Actions",align:"end",skeleton:"60px"},
            header:()=><span className="gz-sr-only">Actions</span>,
            cell:({row})=><div className="gz-dt__row-actions">
              <IconAction label={(editing===row.original.name?"Cancel ":"Edit ")+row.original.name}
                onClick={()=>edit(editing===row.original.name?"":row.original.name)}>
                {editing===row.original.name ? <CloseGlyph/> : <EditIcon/>}
              </IconAction>
              <IconAction label={"Open "+row.original.name} onClick={()=>setDetail(row.original)}>
                <OpenGlyph/>
              </IconAction>
            </div>},
        ]} className={narrow?"gz-business-summary":undefined}/>
      )}
    </div>
  </Card>;
}

export function BusinessWorkspace({settings}:{settings:Settings}) {
  const gutter=settings.compact?5:6;
  return <GoozzProvider material="business" data-font="sans" palette={settings.palette}
    density={settings.compact?"compact":"comfortable"} style={{
      background:"var(--gz-page)", color:"var(--gz-text)", boxSizing:"border-box",
      padding:"var(--gz-space-"+gutter+")", borderRadius:"calc(10px + var(--gz-space-"+gutter+"))",
    }}>
    <Stack gap={gutter}>
      {settings.template==="Analytics" && <Revenue/>}
      <BusinessDemo template={settings.template} pageSize={settings.pageSize}/>
    </Stack>
  </GoozzProvider>;
}
`;export{t as n,n as t};
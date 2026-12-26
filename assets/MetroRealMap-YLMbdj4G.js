import{r as u,j as e}from"./react-USqSMMEU.js";import{L as c}from"./leaflet3d-B_0FmLn5.js";import"./leaflet-BdVKSRIn.js";import{T as r,N,K as P,B as z,S as Y}from"./index-CXmBd4x2.js";import{D}from"./dhakaMetroData-Bt-49_1W.js";import{m as V}from"./structures3d-2gH6S_gG.js";import"./maplibre-C0ISYwEc.js";import"./ai-service-CvZbZagw.js";import"./train-data-YAkirWWq.js";import"./intercity-data-BW-rLUtr.js";import"./react-dom-Cz55FhGx.js";import"./vendor-CRaRQ4vW.js";import"./lucide-DJudQ3HX.js";const T=V;function xe({theme:E,device:H,lang:o,selectedLineId:S,onSelectLine:C,height:J,trip:h}){const s=P[E],g=H==="mobile",F=u.useRef(null),j=u.useRef(null),K=u.useRef(null),[m,M]=u.useState(S||"all"),[v,L]=u.useState(!1),[X,q]=u.useState(!1),[Q,U]=u.useState(null),R=u.useMemo(()=>Object.values(D),[]),_=u.useMemo(()=>{const a=new Set;return R.forEach(i=>{i.stations.forEach(p=>a.add(p.id)),i.branches&&i.branches.forEach(p=>p.stations.forEach(A=>a.add(A.id)))}),a.size},[R]);return u.useEffect(()=>{S&&S!==m&&M(S)},[S]),u.useEffect(()=>{if(!F.current)return;if(j.current)try{j.current.remove()}catch{}const a=[23.805,90.395],i=g?11:12,p=c.map(F.current,{center:a,zoom:i,zoomControl:!1,attributionControl:!1});c.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(p),setTimeout(()=>{try{p.invalidateSize()}catch{}},250),c.control.zoom({position:"bottomright"}).addTo(p);const A=c.layerGroup().addTo(p);return K.current=A,j.current=p,()=>{try{p.remove(),j.current=null}catch{}}},[E]),u.useEffect(()=>{const a=j.current,i=K.current;if(!a||!i)return;i.clearLayers();const p=[];(m==="all"?R:R.filter(t=>t.id===m)).forEach(t=>{const y=t.stations.filter(n=>typeof n.lat=="number"&&typeof n.lng=="number").map(n=>[n.lat,n.lng]),b=t.id==="mrt6"?T:y;y.length>1&&(c.polyline(b,{color:E==="dark"?"#000000":"#ffffff",weight:7,opacity:.6,lineCap:"round",lineJoin:"round"}).addTo(i),c.polyline(b,{color:t.color,weight:4.5,opacity:t.status==="operational"?.95:.8,dashArray:t.status==="operational"?void 0:t.status==="under_construction"?"6, 6":"3, 7",lineCap:"round",lineJoin:"round",...t.id==="mrt6"?{tour:1}:{}}).addTo(i).bindTooltip(`<b>${r(o,t.nameBn,t.nameEn)}</b><br/><span style="font-size:11px;color:#64748b;">${r(o,t.statusBn,t.statusEn)}${t.status==="operational"?"":` · ${r(o,"পথ আনুমানিক","route approximate")}`} · ${N(t.stationCount,o)} ${r(o,"স্টেশন","Stations")}</span>`,{sticky:!0}),b.forEach(d=>p.push(d))),t.branches&&t.branches.length>0&&t.branches.forEach(n=>{const d=n.stations.filter(l=>typeof l.lat=="number"&&typeof l.lng=="number").map(l=>[l.lat,l.lng]),x=t.stations.find(l=>l.id==="notun-bazar"),f=x&&typeof x.lat=="number"?[[x.lat,x.lng],...d]:d;f.length>1&&(c.polyline(f,{color:E==="dark"?"#000000":"#ffffff",weight:6,opacity:.5,lineCap:"round",lineJoin:"round"}).addTo(i),c.polyline(f,{color:t.secondaryColor||t.color,weight:4,opacity:.85,dashArray:"5, 5",lineCap:"round",lineJoin:"round"}).addTo(i).bindTooltip(`<b>${r(o,n.nameBn,n.nameEn)}</b><br/><span style="font-size:11px;color:#64748b;">${r(o,t.statusBn,t.statusEn)}</span>`,{sticky:!0}),f.forEach($=>p.push($)))});const I=[...t.stations];t.branches&&t.branches.forEach(n=>I.push(...n.stations)),I.forEach(n=>{if(typeof n.lat!="number"||typeof n.lng!="number")return;const d=!!n.interchange;if(v&&!d)return;const x=n.type==="underground";let f="",l=[20,20],$=[10,10];d?(l=[28,28],$=[14,14],f=`
            <div style="
              width: 28px;
              height: 28px;
              border-radius: 50%;
              background: #ffffff;
              border: 3px solid ${t.color};
              box-shadow: 0 0 0 3px rgba(240,40,64, 0.4), 0 4px 12px rgba(0,0,0,0.35);
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 13px;
              cursor: pointer;
            ">
              🔄
            </div>
          `):f=`
            <div style="
              width: 18px;
              height: 18px;
              border-radius: 50%;
              background: ${t.color};
              border: 2.5px solid #ffffff;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 9px;
              cursor: pointer;
              color: #ffffff;
            ">
              <div style="width: 5px; height: 5px; border-radius: 50%; background: #ffffff;"></div>
            </div>
          `;const Z=c.divIcon({className:"metro-station-marker",html:f,iconSize:l,iconAnchor:$}),W=c.marker([n.lat,n.lng],{icon:Z,title:r(o,n.nameBn,n.nameEn),alt:r(o,n.nameBn,n.nameEn),zIndexOffset:d?500:100}),O=t.status==="operational"?"#006848":t.status==="under_construction"?"#f02840":"#006848",G=`
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 4px; min-width: 220px; max-width: 280px; color: #1e293b;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 6px;">
              <span style="background: ${t.color}; color: #ffffff; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 6px;">
                ${r(o,t.nameBn,t.nameEn)}
              </span>
              <span style="background: ${O}22; color: ${O}; border: 1px solid ${O}55; font-size: 9px; font-weight: 800; padding: 1px 6px; border-radius: 5px;">
                ${r(o,t.statusBn,t.statusEn)}
              </span>
            </div>

            <div style="font-size: 15px; font-weight: 800; color: #0f172a; line-height: 1.25;">
              ${r(o,n.nameBn,n.nameEn)}
            </div>
            <div style="font-size: 12px; color: #64748b; margin-top: 2px;">
              ${n.nameEn} · ${N(n.distanceKm,o)} km
            </div>

            <div style="margin-top: 8px; display: flex; align-items: center; gap: 6px; font-size: 11px; color: #334155;">
              <span>${x?"🚇":"🚊"}</span>
              <span style="font-weight: 700;">
                ${x?r(o,"পাতাল স্টেশন (Underground)","Underground Station"):r(o,"উড়াল স্টেশন (Elevated)","Elevated Station")}
              </span>
            </div>

            ${n.landmarkBn?`
              <div style="margin-top: 6px; font-size: 11px; color: #64748b; line-height: 1.35;">
                📍 <strong>${r(o,"ল্যান্ডমার্ক:","Landmark:")}</strong> ${r(o,n.landmarkBn,n.landmarkEn??"")}
              </div>
            `:""}

            ${n.interchange?`
              <div style="margin-top: 8px; background: #fef3c7; border: 1px solid #fde68a; border-radius: 8px; padding: 6px 8px; font-size: 11px; font-weight: 700; color: #9c1427; line-height: 1.35;">
                ${r(o,n.interchange.descriptionBn,n.interchange.descriptionEn)}
              </div>
            `:""}
          </div>
        `;W.bindPopup(G,{maxWidth:300}),W.on("click",()=>{U(n)}),W.addTo(i)})});const B=t=>D.mrt6.stations.findIndex(y=>[y.nameEn,y.nameBn].some(b=>b.toLowerCase()===t.toLowerCase())),k=h?B(h.from):-1,w=h?B(h.to):-1;if(h&&k>=0&&w>=0&&k!==w){const t=D.mrt6.stations.slice(Math.min(k,w),Math.max(k,w)+1).map(d=>[d.lat,d.lng]),y=([d,x])=>T.reduce((f,l,$)=>(l[0]-d)**2+(l[1]-x)**2<(T[f][0]-d)**2+(T[f][1]-x)**2?$:f,0),b=y(t[0]),I=y(t[t.length-1]),n=T.slice(Math.min(b,I),Math.max(b,I)+1);c.polyline(n,{color:"#0b0b12",weight:11,opacity:.9}).addTo(i),c.polyline(k<w?n:[...n].reverse(),{color:"#facc15",weight:6,tour:2}).addTo(i),[[k,"#1d4ed8",r(o,"যাত্রা শুরু","Your start")],[w,"#ea580c",r(o,"গন্তব্য","Your destination")]].forEach(([d,x,f])=>{const l=D.mrt6.stations[d];c.circleMarker([l.lat,l.lng],{radius:11,color:"#fff",weight:3,fillColor:x,fillOpacity:1}).addTo(i).bindTooltip(`${f}: ${r(o,l.nameBn,l.nameEn)}`,{permanent:!0,direction:d===k?"left":"right"})}),a.fitBounds(c.latLngBounds(t),{padding:[60,90],maxZoom:14});return}if(m!=="all"&&p.length>0)try{a.fitBounds(c.latLngBounds(p),{padding:[40,40],maxZoom:14})}catch{}},[m,v,E,o,h==null?void 0:h.from,h==null?void 0:h.to]),e.jsxs("div",{style:{position:"relative",borderRadius:18,overflow:"hidden",border:`1px solid ${s.line}`,background:s.panel,boxShadow:"0 4px 20px rgba(0,0,0,0.06)"},children:[e.jsxs("div",{style:{padding:g?"10px 12px 8px":"14px 16px 10px",background:s.panel,borderBottom:`1px solid ${s.line}`,display:"flex",flexDirection:"column",gap:10},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontSize:18},children:"🗺️"}),e.jsxs("div",{children:[e.jsx("div",{style:{fontFamily:z,fontWeight:800,fontSize:g?15:16,color:s.text},children:r(o,"ঢাকা মেট্রো রেল লাইভ রিয়েল ম্যাপ ও স্টেশন নেটওয়ার্ক","Dhaka Metro Rail Real Route Map & Station Network")}),e.jsx("div",{style:{fontFamily:z,fontSize:11,color:s.textDim,marginTop:1},children:r(o,`৬টি মেট্রো করিডোর · মোট ${N(_,o)}টি স্টেশন চিহ্নিত ও সকল সংযোগ (Interchange) হাব`,`6 Metro Corridors · ${_} Stations & Multi-modal Interchange Hubs`)})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsxs("button",{onClick:()=>L(!v),style:{display:"inline-flex",alignItems:"center",gap:5,padding:g?"5px 9px":"6px 12px",borderRadius:999,border:`1.5px solid ${v?"#f02840":s.line}`,background:v?"rgba(240,40,64, 0.15)":s.inputBg,color:v?"#f02840":s.textDim,cursor:"pointer",fontFamily:z,fontSize:11,fontWeight:700,transition:"all 0.15s ease"},children:[e.jsx("span",{children:"🔄"}),e.jsx("span",{children:r(o,"শুধু ইন্টারচেঞ্জ","Interchanges Only")})]}),e.jsxs("button",{onClick:()=>{M("all"),L(!1),j.current&&j.current.setView([23.805,90.395],g?11:12)},style:{display:"inline-flex",alignItems:"center",gap:4,padding:g?"5px 9px":"6px 12px",borderRadius:999,border:`1px solid ${s.line}`,background:s.inputBg,color:s.textDim,cursor:"pointer",fontFamily:Y,fontSize:11,fontWeight:600},children:[e.jsx("span",{children:"🎯"}),e.jsx("span",{children:r(o,"রিসেট ভিউ","Reset")})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",paddingBottom:2},children:[e.jsx("button",{onClick:()=>{M("all"),C&&C("mrt6")},style:{padding:"5px 11px",borderRadius:999,border:`1.5px solid ${m==="all"?s.primary:s.line}`,background:m==="all"?`linear-gradient(135deg, ${s.primary}, ${s.primaryDeep})`:s.inputBg,color:m==="all"?s.primaryInk:s.textDim,cursor:"pointer",fontFamily:z,fontSize:11,fontWeight:700,flexShrink:0,whiteSpace:"nowrap"},children:r(o,"সকল লাইন (All)","All Lines (6)")}),R.map(a=>{const i=m===a.id;return e.jsxs("button",{onClick:()=>{M(a.id),C&&C(a.id)},style:{padding:"5px 11px",borderRadius:999,border:`1.5px solid ${i?a.color:s.line}`,background:i?a.color:s.inputBg,color:i?"#ffffff":s.textDim,cursor:"pointer",fontFamily:z,fontSize:11,fontWeight:700,flexShrink:0,whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:5},children:[e.jsx("span",{style:{width:8,height:8,borderRadius:"50%",background:i?"#ffffff":a.color}}),e.jsx("span",{children:r(o,a.nameBn.split(" ")[0]+" "+a.number.replace("Line ",""),a.number)})]},a.id)})]})]}),e.jsx("div",{ref:F,style:{width:"100%",height:J||(g?380:460),position:"relative",zIndex:1}}),e.jsxs("div",{style:{padding:g?"8px 12px":"10px 16px",background:s.panelMuted,borderTop:`1px solid ${s.line}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8,fontSize:11,color:s.textDim},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:5},children:[e.jsx("span",{style:{display:"inline-block",width:14,height:14,borderRadius:"50%",background:"#fff",border:"2px solid #f02840",textAlign:"center",fontSize:9,lineHeight:"10px"},children:"🔄"}),e.jsx("span",{children:r(o,"ইন্টারচেঞ্জ হাব","Interchange Hub")})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{children:"🚊"}),e.jsx("span",{children:r(o,"উড়াল স্টেশন","Elevated")})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{children:"🚇"}),e.jsx("span",{children:r(o,"পাতাল স্টেশন","Underground")})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#00A651"}}),e.jsx("span",{children:"MRT-6"})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#f02840"}}),e.jsx("span",{children:"MRT-1"})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#E11D48"}}),e.jsx("span",{children:"MRT-5N"})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#006848"}}),e.jsx("span",{children:"MRT-5S"})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#006848"}}),e.jsx("span",{children:"MRT-2"})]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx("span",{style:{width:12,height:3,borderRadius:2,background:"#f02840"}}),e.jsx("span",{children:"MRT-4"})]})]})]})]})}export{xe as MetroRealMap};

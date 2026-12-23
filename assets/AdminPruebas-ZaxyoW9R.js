import{r as e}from"./chunk-DECur_0Z.js";import{n as t,t as n}from"./jsx-runtime-CP2iHdEU.js";import{n as r}from"./dist-C8VuGt1s.js";import"./supabase-CVuPpFIO.js";import{At as i,On as a,St as o,U as s,Yn as c,an as l,dn as u,gt as d,xt as f}from"./api-VgqaGaRJ.js";var p=e(t(),1),m=n(),h=()=>{let[e,t]=(0,p.useState)([]),[n,i]=(0,p.useState)([]),[s,c]=(0,p.useState)(!0),[u,h]=(0,p.useState)(!1),[v,y]=(0,p.useState)(``),[b,x]=(0,p.useState)([]),[S,C]=(0,p.useState)(`Transferencia`),[w,T]=(0,p.useState)(`Con Envío`),[E,D]=(0,p.useState)({nombre:`Cliente de Prueba`,email:`prueba@wepi.com.ar`,direccion:`Av. Corrientes 1234, CABA`,telefono:`1122334455`}),[O,k]=(0,p.useState)(null),[A,j]=(0,p.useState)(null),[M,N]=(0,p.useState)(!1);(0,p.useEffect)(()=>{(async()=>{c(!0);try{t((await d()).filter(e=>e.admin_status===`Aceptado`||e.admin_status===`Pendiente`)),i(await f())}catch{r.error(`Error al cargar datos iniciales`)}finally{c(!1)}})()},[]);let P=e=>{y(e),x([])},F=e=>{b.find(t=>t.id===e.id)?x(b.map(t=>t.id===e.id?{...t,qty:t.qty+1}:t)):x([...b,{...e,qty:1}]),r.success(`${e.nombre} añadido`)},I=e=>{x(b.filter(t=>t.id!==e))},L=(e,t)=>{x(b.map(n=>{if(n.id===e){let e=Math.max(1,n.qty+t);return{...n,qty:e}}return n}))},R=()=>b.reduce((e,t)=>e+t.precio*t.qty,0)+(w===`Con Envío`?2500:0),z=async()=>{if(b.length===0){r.error(`Añade al menos un producto`);return}if(!v){r.error(`Selecciona un local`);return}h(!0);try{let e=await a({userId:`USR-PRUEBA-`+Date.now(),direccion:E.direccion,metodoPago:S.toLowerCase(),observaciones:`PEDIDO DE PRUEBA DESDE ADMIN`,tipoEntrega:w,items:b.map(e=>({id:e.id,local_id:e.local_id,nombre:e.nombre,precio:e.precio,cantidad:e.qty})),emailCliente:E.email,nombreCliente:E.nombre,estadoInicial:S===`MercadoPago`||S===`Transferencia`?`Pendiente de Pago`:w===`Con Envío`?`Pendiente`:`Confirmado`,totalCalculado:R(),lat:-34.6037,lng:-58.3816,precioEnvio:w===`Con Envío`?2500:0});e.success&&(r.success(`Pedido de prueba creado con éxito!`),k(e.pedidoId),B(e.pedidoId))}catch(e){console.error(e),r.error(`Error al crear pedido: `+e.message)}finally{h(!1)}},B=async e=>{N(!0);try{j(await o(e))}catch{r.error(`Error al cargar detalle del pedido`)}finally{N(!1)}},V=async e=>{if(O)try{await l(O,e),r.success(`Estado actualizado a: ${e}`),B(O)}catch{r.error(`Error al actualizar estado`)}},H=e=>`$${Number(e).toLocaleString(`es-AR`)}`;if(s)return(0,m.jsx)(`div`,{className:`loading-state`,children:`Preparando entorno de pruebas...`});let U=n.filter(e=>e.local_id===v);return(0,m.jsxs)(`div`,{className:`admin-pruebas-container animate-fade-in`,children:[(0,m.jsxs)(`div`,{className:`pruebas-grid`,children:[(0,m.jsxs)(`div`,{className:`pruebas-pane config-pane`,children:[(0,m.jsxs)(`section`,{className:`pane-section`,children:[(0,m.jsx)(`h3`,{children:`1. Datos del Cliente (Mock)`}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Nombre`}),(0,m.jsx)(`input`,{type:`text`,value:E.nombre,onChange:e=>D({...E,nombre:e.target.value})})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Email`}),(0,m.jsx)(`input`,{type:`email`,value:E.email,onChange:e=>D({...E,email:e.target.value})})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Dirección`}),(0,m.jsx)(`input`,{type:`text`,value:E.direccion,onChange:e=>D({...E,direccion:e.target.value})})]})]}),(0,m.jsxs)(`section`,{className:`pane-section`,children:[(0,m.jsx)(`h3`,{children:`2. Configuración`}),(0,m.jsx)(`div`,{className:`config-row`,children:(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Local`}),(0,m.jsxs)(`select`,{value:v,onChange:e=>P(e.target.value),children:[(0,m.jsx)(`option`,{value:``,children:`Seleccionar Local...`}),e.map(e=>(0,m.jsx)(`option`,{value:e.id,children:e.nombre},e.id))]})]})}),(0,m.jsxs)(`div`,{className:`config-row dvoj`,children:[(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Método Pago`}),(0,m.jsxs)(`select`,{value:S,onChange:e=>C(e.target.value),children:[(0,m.jsx)(`option`,{value:`Transferencia`,children:`Transferencia (Manual)`}),(0,m.jsx)(`option`,{value:`Efectivo`,children:`Efectivo`}),(0,m.jsx)(`option`,{value:`MercadoPago`,children:`MercadoPago (Simular Link)`})]})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Tipo Entrega`}),(0,m.jsxs)(`select`,{value:w,onChange:e=>T(e.target.value),children:[(0,m.jsx)(`option`,{value:`Con Envío`,children:`Con Envío`}),(0,m.jsx)(`option`,{value:`Retiro en Local`,children:`Retiro en Local`})]})]})]})]}),(0,m.jsxs)(`section`,{className:`pane-section`,children:[(0,m.jsx)(`h3`,{children:`3. Selección de Productos`}),(0,m.jsx)(`div`,{className:`menu-selector-box`,children:v?(0,m.jsx)(`div`,{className:`menu-mini-list`,children:U.map(e=>(0,m.jsxs)(`div`,{className:`menu-mini-item`,children:[(0,m.jsxs)(`div`,{className:`item-info`,children:[(0,m.jsx)(`strong`,{children:e.nombre}),(0,m.jsx)(`span`,{children:H(e.precio)})]}),(0,m.jsx)(`button`,{className:`btn-add`,onClick:()=>F(e),children:`+`})]},e.id))}):(0,m.jsx)(`p`,{className:`placeholder-text`,children:`Selecciona un local para ver su menú`})})]})]}),(0,m.jsxs)(`div`,{className:`pruebas-pane status-pane`,children:[(0,m.jsxs)(`section`,{className:`pane-section cart-section`,children:[(0,m.jsx)(`h3`,{children:`Detalle del Pedido Actual`}),(0,m.jsx)(`div`,{className:`cart-list`,children:b.length===0?(0,m.jsx)(`p`,{className:`placeholder-text`,children:`Carrito vacío`}):b.map(e=>(0,m.jsxs)(`div`,{className:`cart-item`,children:[(0,m.jsxs)(`div`,{className:`qty-controls`,children:[(0,m.jsx)(`button`,{onClick:()=>L(e.id,-1),children:`-`}),(0,m.jsx)(`span`,{children:e.qty}),(0,m.jsx)(`button`,{onClick:()=>L(e.id,1),children:`+`})]}),(0,m.jsxs)(`div`,{className:`item-detail`,children:[(0,m.jsx)(`strong`,{children:e.nombre}),(0,m.jsx)(`span`,{children:H(e.precio*e.qty)})]}),(0,m.jsx)(`button`,{className:`btn-remove`,onClick:()=>I(e.id),children:`×`})]},e.id))}),(0,m.jsxs)(`div`,{className:`cart-summary`,children:[w===`Con Envío`&&(0,m.jsxs)(`div`,{className:`summary-line`,children:[(0,m.jsx)(`span`,{children:`Envío`}),` `,(0,m.jsx)(`span`,{children:`$2.500`})]}),(0,m.jsxs)(`div`,{className:`summary-total`,children:[(0,m.jsx)(`span`,{children:`TOTAL`}),(0,m.jsx)(`span`,{children:H(R())})]})]}),(0,m.jsx)(`button`,{className:`btn btn-primary btn-block create-btn`,disabled:u||b.length===0,onClick:z,children:u?`Creando...`:`🚀 Lanzar Pedido de Prueba`})]}),A&&(0,m.jsxs)(`section`,{className:`pane-section result-section animate-slide-up`,children:[(0,m.jsxs)(`div`,{className:`result-header`,children:[(0,m.jsxs)(`h4`,{children:[`✅ Pedido ID: #`,A.num_confirmacion||A.id.substring(0,9)]}),(0,m.jsx)(`span`,{className:`badge ${A.estado.toLowerCase().replace(` `,`-`)}`,children:A.estado})]}),(0,m.jsxs)(`div`,{className:`status-timeline`,children:[(0,m.jsx)(`h5`,{children:`Simular Estados (Pipeline)`}),(0,m.jsxs)(`div`,{className:`pipeline-btns`,children:[(A.estado===`Pendiente de Pago`||A.estado===`Buscando Repartidor`)&&(0,m.jsx)(`button`,{className:`btn btn-block btn-confirm-pay`,onClick:()=>V(`Confirmado`),children:`✅ Recibir Pago y Marcar como CONFIRMADO`}),(0,m.jsxs)(`div`,{className:`step-group`,children:[(0,m.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>V(`Buscando Repartidor`),disabled:A.estado===`Buscando Repartidor`,children:`🔍 Buscando...`}),(0,m.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>V(`Confirmado`),disabled:A.estado===`Confirmado`,children:`✔️ Confirmado`}),(0,m.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>V(`Preparando`),disabled:A.estado===`Preparando`,children:`🍳 Preparando`}),(0,m.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>V(`Listo`),disabled:A.estado===`Listo`,children:`📦 Listo`}),(0,m.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>V(`En camino`),disabled:A.estado===`En camino`,children:`🏍️ En camino`}),(0,m.jsx)(`button`,{className:`btn btn-sm btn-success`,onClick:()=>V(`Entregado`),disabled:A.estado===`Entregado`,children:`🏁 Entregado`})]})]})]}),(0,m.jsxs)(`div`,{className:`order-health-check`,children:[(0,m.jsx)(`h5`,{children:`Estado en Hojas (Tablas)`}),(0,m.jsxs)(`div`,{className:`health-grid`,children:[(0,m.jsxs)(`div`,{className:`health-item`,children:[(0,m.jsx)(`span`,{className:`label`,children:`En pedidos_general:`}),(0,m.jsx)(`span`,{className:`value status-pill`,children:A.estado})]}),(0,m.jsxs)(`div`,{className:`health-item`,children:[(0,m.jsx)(`span`,{className:`label`,children:`En pedidos_locales:`}),(0,m.jsx)(`span`,{className:`value status-pill`,children:A.locales_info?.[0]?.estado||`N/A`})]})]}),(0,m.jsxs)(`div`,{style:{marginTop:`10px`,fontSize:`0.75rem`,color:`#64748b`},children:[`* La app de tickets debe detectar el cambio a `,(0,m.jsx)(`strong`,{children:`Confirmado`}),` en ambas tablas.`]}),(0,m.jsx)(`button`,{className:`btn btn-link`,onClick:()=>B(A.id),children:`🔄 Sincronizar / Refrescar`})]})]})]})]}),(0,m.jsx)(`style`,{dangerouslySetInnerHTML:{__html:`
                .btn-confirm-pay {
                    background: #10b981;
                    color: white;
                    padding: 15px;
                    border-radius: 8px;
                    font-weight: 800;
                    margin-bottom: 5px;
                    box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.4);
                }
                .admin-pruebas-container {
                    padding: 20px;
                    background: #f8fafc;
                    min-height: 100%;
                }
                .pruebas-grid {
                    display: grid;
                    grid-template-columns: 1fr 1.2fr;
                    gap: 25px;
                }
                .pruebas-pane {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .pane-section {
                    background: white;
                    border-radius: 12px;
                    padding: 20px;
                    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
                    border: 1px solid #e2e8f0;
                }
                .pane-section h3 {
                    margin-top: 0;
                    font-size: 1.1rem;
                    color: #1e293b;
                    border-bottom: 2px solid #f1f5f9;
                    padding-bottom: 10px;
                    margin-bottom: 15px;
                }
                .input-group {
                    margin-bottom: 12px;
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                .input-group label {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #64748b;
                }
                .input-group input, .input-group select {
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    border-radius: 8px;
                    outline: none;
                    transition: border-color 0.2s;
                }
                .input-group input:focus, .input-group select:focus {
                    border-color: #ef4444;
                }
                .config-row {
                    display: grid;
                    gap: 15px;
                }
                .config-row.dvoj { grid-template-columns: 1fr 1fr; }

                .menu-selector-box {
                    max-height: 300px;
                    overflow-y: auto;
                    border: 1px solid #f1f5f9;
                    border-radius: 8px;
                    background: #fbfbfc;
                }
                .menu-mini-list {
                    display: flex;
                    flex-direction: column;
                }
                .menu-mini-item {
                    padding: 12px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid #f1f5f9;
                }
                .menu-mini-item:last-child { border-bottom: none; }
                .item-info { display: flex; flex-direction: column; }
                .item-info strong { font-size: 0.9rem; }
                .item-info span { font-size: 0.8rem; color: #ef4444; font-weight: 700; }
                .btn-add {
                    background: #f1f5f9;
                    border: none;
                    width: 30px;
                    height: 30px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: bold;
                    color: #475569;
                    transition: all 0.2s;
                }
                .btn-add:hover { background: #ef4444; color: white; }

                .cart-list { margin-bottom: 20px; }
                .cart-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px;
                    background: #f8fafc;
                    border-radius: 8px;
                    margin-bottom: 8px;
                }
                .qty-controls {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    background: white;
                    padding: 2px 8px;
                    border-radius: 20px;
                    border: 1px solid #e2e8f0;
                }
                .qty-controls button {
                    border: none; background: transparent; cursor: pointer; font-size: 1.2rem;
                }
                .item-detail { flex: 1; display: flex; flex-direction: column; }
                .item-detail strong { font-size: 0.85rem; }
                .item-detail span { font-size: 0.75rem; color: #64748b; }
                .btn-remove { border: none; background: transparent; color: #94a3b8; cursor: pointer; font-size: 1.2rem; }
                .btn-remove:hover { color: #ef4444; }

                .cart-summary {
                    border-top: 2px dashed #e2e8f0;
                    padding-top: 15px;
                    margin-bottom: 20px;
                }
                .summary-line { display: flex; justify-content: space-between; font-size: 0.9rem; color: #64748b; margin-bottom: 5px; }
                .summary-total { display: flex; justify-content: space-between; font-weight: 800; font-size: 1.2rem; color: #1e293b; }

                .btn-block { width: 100%; padding: 15px; font-weight: 700; font-size: 1rem; }
                .create-btn { box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.4); }

                .result-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }
                .status-timeline h5 { margin: 0 0 12px 0; font-size: 0.85rem; color: #64748b; text-transform: uppercase; }
                .pipeline-btns { display: flex; flex-direction: column; gap: 15px; }
                .step-group { display: flex; flex-wrap: wrap; gap: 8px; }
                .btn-mp { background: #009ee3; color: white; }
                .btn-transf { background: #1e293b; color: white; }
                
                .order-health-check {
                    margin-top: 25px;
                    padding: 15px;
                    background: #f0fdf4;
                    border-radius: 10px;
                    border: 1px solid #dcfce7;
                }
                .order-health-check h5 { margin: 0 0 10px 0; color: #166534; font-size: 0.8rem; }
                .health-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                .health-item { font-size: 0.8rem; display: flex; flex-direction: column; }
                .health-item .label { color: #4b6352; font-weight: 600; }
                .health-item .value { font-family: monospace; font-size: 0.9rem; color: #166534; }
                .status-pill { background: #166534; color: white !important; padding: 2px 6px; border-radius: 4px; display: inline-block; font-weight: bold; }

                .btn-link { background: none; border: none; color: #ef4444; font-size: 0.75rem; text-decoration: underline; margin-top: 10px; cursor: pointer; }

                .placeholder-text { text-align: center; color: #94a3b8; font-style: italic; padding: 20px; }

                @media (max-width: 1024px) {
                    .pruebas-grid { grid-template-columns: 1fr; }
                }
            `}}),(0,m.jsx)(_,{}),(0,m.jsx)(g,{})]})},g=()=>{let[e,t]=(0,p.useState)([]),[n,a]=(0,p.useState)(!0),[o,c]=(0,p.useState)({name:`Promo 5% Reintegro`,type:`earn`,value:5,min_order_amount:8e3,expiry_days:5,active:!0}),l=async()=>{a(!0);try{t(await i())}catch{r.error(`Error al cargar campañas`)}finally{a(!1)}};(0,p.useEffect)(()=>{l()},[]);let d=async()=>{try{await u(o),r.success(`Campaña guardada`),l(),c({name:``,type:`earn`,value:0,min_order_amount:0,expiry_days:7,active:!0})}catch{r.error(`Error al guardar`)}},f=async e=>{if(window.confirm(`¿Eliminar campaña?`))try{await s(e),r.success(`Eliminado`),l()}catch{r.error(`Error al eliminar`)}},h=e=>{c(e),window.scrollTo({top:document.body.scrollHeight,behavior:`smooth`})};return(0,m.jsxs)(`section`,{className:`pane-section wallet-config-box`,style:{marginTop:`25px`,background:`#fff`},children:[(0,m.jsx)(`h3`,{children:`⚙️ Configuración de Créditos (Marketing)`}),(0,m.jsxs)(`div`,{className:`campaign-form`,style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`15px`,marginBottom:`25px`,padding:`15px`,background:`#f8fafc`,borderRadius:`12px`},children:[(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Nombre de la Campaña`}),(0,m.jsx)(`input`,{type:`text`,value:o.name,onChange:e=>c({...o,name:e.target.value}),placeholder:`Ej: Promo Reintegro 5%`})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Porcentaje Reintegro (%)`}),(0,m.jsx)(`input`,{type:`number`,value:o.value,onChange:e=>c({...o,value:Number(e.target.value)})})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Mínimo de Compra ($)`}),(0,m.jsx)(`input`,{type:`number`,value:o.min_order_amount,onChange:e=>c({...o,min_order_amount:Number(e.target.value)})})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Tope máximo de reintegro ($)`}),(0,m.jsx)(`input`,{type:`number`,value:o.max_cap,onChange:e=>c({...o,max_cap:Number(e.target.value)}),placeholder:`Ej: 500`})]}),(0,m.jsxs)(`div`,{className:`input-group`,children:[(0,m.jsx)(`label`,{children:`Días de Vencimiento`}),(0,m.jsx)(`input`,{type:`number`,value:o.expiry_days,onChange:e=>c({...o,expiry_days:Number(e.target.value)})})]}),(0,m.jsxs)(`div`,{className:`input-group`,style:{flexDirection:`row`,alignItems:`center`,gap:`10px`},children:[(0,m.jsx)(`input`,{type:`checkbox`,checked:o.active,onChange:e=>c({...o,active:e.target.checked}),id:`camp-active`}),(0,m.jsx)(`label`,{htmlFor:`camp-active`,style:{marginBottom:0},children:`Campaña Activa`})]}),(0,m.jsxs)(`div`,{style:{alignSelf:`end`},children:[(0,m.jsx)(`button`,{className:`btn btn-primary`,onClick:d,style:{width:`100%`,padding:`10px`},children:o.id?`Actualizar Campaña`:`Crear Nueva Campaña`}),o.id&&(0,m.jsx)(`button`,{className:`btn btn-link`,onClick:()=>c({name:``,type:`earn`,value:0,min_order_amount:0,expiry_days:7,active:!0}),children:`Cancelar Edición`})]})]}),(0,m.jsx)(`div`,{className:`campaigns-list`,children:(0,m.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{style:{textAlign:`left`,borderBottom:`2px solid #f1f5f9`},children:[(0,m.jsx)(`th`,{style:{padding:`10px`},children:`Campaña`}),(0,m.jsx)(`th`,{children:`Valor`}),(0,m.jsx)(`th`,{children:`Mínimo`}),(0,m.jsx)(`th`,{children:`Vencimiento`}),(0,m.jsx)(`th`,{children:`Estado`}),(0,m.jsx)(`th`,{children:`Acciones`})]})}),(0,m.jsx)(`tbody`,{children:e.map(e=>(0,m.jsxs)(`tr`,{style:{borderBottom:`1px solid #f1f5f9`},children:[(0,m.jsx)(`td`,{style:{padding:`10px`},children:(0,m.jsx)(`strong`,{children:e.name})}),(0,m.jsxs)(`td`,{children:[e.value,`%`]}),(0,m.jsxs)(`td`,{children:[`$`,e.min_order_amount?.toLocaleString()]}),(0,m.jsxs)(`td`,{children:[e.expiry_days,` días`]}),(0,m.jsx)(`td`,{children:(0,m.jsx)(`span`,{style:{color:e.active?`#10b981`:`#ef4444`,fontWeight:`bold`},children:e.active?`ACTIVA`:`PAUSADA`})}),(0,m.jsxs)(`td`,{children:[(0,m.jsx)(`button`,{className:`btn-add`,onClick:()=>h(e),style:{marginRight:`5px`},children:`✎`}),(0,m.jsx)(`button`,{className:`btn-add`,onClick:()=>f(e.id),style:{color:`#ef4444`},children:`🗑️`})]})]},e.id))})]})})]})},_=()=>{let[e,t]=(0,p.useState)(null),[n,r]=(0,p.useState)(!0);return(0,p.useEffect)(()=>{(async()=>{try{t(await c())}catch(e){console.error(e)}finally{r(!1)}})()},[]),n?null:(0,m.jsxs)(`section`,{className:`pane-section wallet-admin-box`,style:{marginTop:`25px`,border:`1px solid #bbf7d0`,background:`#f0fdf4`},children:[(0,m.jsx)(`h3`,{style:{borderBottomColor:`#bbf7d0`,color:`#166534`},children:`📊 Métricas de Billetera (Total Sistema)`}),(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(150px, 1fr))`,gap:`20px`},children:[(0,m.jsxs)(`div`,{className:`stat-card`,children:[(0,m.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Crédito Generado (Earn)`}),(0,m.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#166534`},children:[`$`,e.totalEarned.toLocaleString(`es-AR`)]})]}),(0,m.jsxs)(`div`,{className:`stat-card`,children:[(0,m.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Crédito Usado (Spend)`}),(0,m.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#ef4444`},children:[`$`,e.totalSpent.toLocaleString(`es-AR`)]})]}),(0,m.jsxs)(`div`,{className:`stat-card`,children:[(0,m.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Saldo en Billeteras`}),(0,m.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#10b981`},children:[`$`,e.balance.toLocaleString(`es-AR`)]})]})]}),(0,m.jsx)(`p`,{style:{fontSize:`0.7rem`,color:`#166534`,marginTop:`15px`,opacity:.8},children:`* Estas métricas son globales de todos los usuarios usando el sistema de crédito.`})]})};export{h as default};
import{r as e}from"./chunk-DECur_0Z.js";import{t}from"./react-DYpzXrK8.js";import{n}from"./dist-DEz34_E_.js";import"./Servicio-Cz60BhId.js";import"./Zona-BtVGePpa.js";import"./crm-BDQrVYYL.js";import{t as r}from"./jsx-runtime-CfpyoAhj.js";import"./datos-Co40-S2_.js";import{t as i}from"./administracion-DXHvg8gJ.js";import{t as a}from"./catalogo-CRG5tVU7.js";import"./mundial-C9h3xIru.js";import"./EstadoDePedido-DHDNISy7.js";import"./cierre-D0ZrogCT.js";import"./MomentoArgentino-C8EarEDB.js";import"./horarios-D-tEjQHS.js";import{t as o}from"./pedidos-AYKYI0vh.js";import{t as s}from"./administracion-CzXXkOTC.js";import{t as c}from"./billetera-DOybQdLz.js";import{t as l}from"./Tabla-zRcwf6Gr.js";var u=e(t(),1),d=r(),f=()=>{let[e,t]=(0,u.useState)([]),[r,c]=(0,u.useState)([]),[l,f]=(0,u.useState)(!0),[h,g]=(0,u.useState)(!1),[_,v]=(0,u.useState)(``),[y,b]=(0,u.useState)([]),[x,S]=(0,u.useState)(`Transferencia`),[C,w]=(0,u.useState)(`Con Envío`),[T,E]=(0,u.useState)({nombre:`Cliente de Prueba`,email:`prueba@wepi.com.ar`,direccion:`Av. Corrientes 1234, CABA`,telefono:`1122334455`}),[D,O]=(0,u.useState)(null),[k,A]=(0,u.useState)(null);(0,u.useEffect)(()=>{(async()=>{f(!0);try{t((await i.getLocales()).filter(e=>e.admin_status===`Aceptado`||e.admin_status===`Pendiente`)),c(await a.adminGetMenuCompleto())}catch{n.error(`Error al cargar datos iniciales`)}finally{f(!1)}})()},[]);let j=e=>{v(e),b([])},M=e=>{y.find(t=>t.id===e.id)?b(y.map(t=>t.id===e.id?{...t,qty:t.qty+1}:t)):b([...y,{...e,qty:1}]),n.success(`${e.nombre} añadido`)},N=e=>{b(y.filter(t=>t.id!==e))},P=(e,t)=>{b(y.map(n=>{if(n.id===e){let e=Math.max(1,n.qty+t);return{...n,qty:e}}return n}))},F=()=>y.reduce((e,t)=>e+t.precio*t.qty,0)+(C===`Con Envío`?2500:0),I=async()=>{if(y.length===0){n.error(`Agregá al menos un producto`);return}if(!_){n.error(`Seleccioná un local`);return}g(!0);try{let e={userId:`USR-PRUEBA-`+Date.now(),direccion:T.direccion,metodoPago:x.toLowerCase(),observaciones:`PEDIDO DE PRUEBA DESDE ADMIN`,tipoEntrega:C,items:y.map(e=>({id:e.id,local_id:e.local_id,nombre:e.nombre,precio:e.precio,cantidad:e.qty})),emailCliente:T.email,nombreCliente:T.nombre,estadoInicial:x===`MercadoPago`||x===`Transferencia`?`Pendiente de Pago`:C===`Con Envío`?`Pendiente`:`Confirmado`,totalCalculado:F(),lat:-34.6037,lng:-58.3816,precioEnvio:C===`Con Envío`?2500:0},t=await o.crearPedido(e);t.success&&(n.success(`Pedido de prueba creado con éxito!`),O(t.pedidoId),L(t.pedidoId))}catch(e){console.error(e),n.error(`Error al crear pedido: `+e.message)}finally{g(!1)}},L=async e=>{try{A(await s.getPedidoDetalle(e))}catch{n.error(`Error al cargar detalle del pedido`)}},R=async e=>{if(D)try{await s.updatePedidoStatus(D,e),n.success(`Estado actualizado a: ${e}`),L(D)}catch{n.error(`Error al actualizar estado`)}},z=e=>`$${Number(e).toLocaleString(`es-AR`)}`;if(l)return(0,d.jsx)(`div`,{className:`loading-state`,children:`Preparando entorno de pruebas...`});let B=r.filter(e=>e.local_id===_);return(0,d.jsxs)(`div`,{className:`admin-pruebas-container animate-fade-in`,children:[(0,d.jsxs)(`div`,{className:`pruebas-grid`,children:[(0,d.jsxs)(`div`,{className:`pruebas-pane config-pane`,children:[(0,d.jsxs)(`section`,{className:`pane-section`,children:[(0,d.jsx)(`h3`,{children:`1. Datos del Cliente (Mock)`}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Nombre`}),(0,d.jsx)(`input`,{type:`text`,value:T.nombre,onChange:e=>E({...T,nombre:e.target.value})})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Email`}),(0,d.jsx)(`input`,{type:`email`,value:T.email,onChange:e=>E({...T,email:e.target.value})})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Dirección`}),(0,d.jsx)(`input`,{type:`text`,value:T.direccion,onChange:e=>E({...T,direccion:e.target.value})})]})]}),(0,d.jsxs)(`section`,{className:`pane-section`,children:[(0,d.jsx)(`h3`,{children:`2. Configuración`}),(0,d.jsx)(`div`,{className:`config-row`,children:(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Local`}),(0,d.jsxs)(`select`,{value:_,onChange:e=>j(e.target.value),children:[(0,d.jsx)(`option`,{value:``,children:`Seleccionar Local...`}),e.map(e=>(0,d.jsx)(`option`,{value:e.id,children:e.nombre},e.id))]})]})}),(0,d.jsxs)(`div`,{className:`config-row dvoj`,children:[(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Método Pago`}),(0,d.jsxs)(`select`,{value:x,onChange:e=>S(e.target.value),children:[(0,d.jsx)(`option`,{value:`Transferencia`,children:`Transferencia (Manual)`}),(0,d.jsx)(`option`,{value:`Efectivo`,children:`Efectivo`}),(0,d.jsx)(`option`,{value:`MercadoPago`,children:`MercadoPago (Simular Link)`})]})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Tipo Entrega`}),(0,d.jsxs)(`select`,{value:C,onChange:e=>w(e.target.value),children:[(0,d.jsx)(`option`,{value:`Con Envío`,children:`Con Envío`}),(0,d.jsx)(`option`,{value:`Retiro en Local`,children:`Retiro en Local`})]})]})]})]}),(0,d.jsxs)(`section`,{className:`pane-section`,children:[(0,d.jsx)(`h3`,{children:`3. Selección de Productos`}),(0,d.jsx)(`div`,{className:`menu-selector-box`,children:_?(0,d.jsx)(`div`,{className:`menu-mini-list`,children:B.map(e=>(0,d.jsxs)(`div`,{className:`menu-mini-item`,children:[(0,d.jsxs)(`div`,{className:`item-info`,children:[(0,d.jsx)(`strong`,{children:e.nombre}),(0,d.jsx)(`span`,{children:z(e.precio)})]}),(0,d.jsx)(`button`,{className:`btn-add`,onClick:()=>M(e),children:`+`})]},e.id))}):(0,d.jsx)(`p`,{className:`placeholder-text`,children:`Seleccioná un local para ver su menú`})})]})]}),(0,d.jsxs)(`div`,{className:`pruebas-pane status-pane`,children:[(0,d.jsxs)(`section`,{className:`pane-section cart-section`,children:[(0,d.jsx)(`h3`,{children:`Detalle del Pedido Actual`}),(0,d.jsx)(`div`,{className:`cart-list`,children:y.length===0?(0,d.jsx)(`p`,{className:`placeholder-text`,children:`Carrito vacío`}):y.map(e=>(0,d.jsxs)(`div`,{className:`cart-item`,children:[(0,d.jsxs)(`div`,{className:`qty-controls`,children:[(0,d.jsx)(`button`,{onClick:()=>P(e.id,-1),children:`-`}),(0,d.jsx)(`span`,{children:e.qty}),(0,d.jsx)(`button`,{onClick:()=>P(e.id,1),children:`+`})]}),(0,d.jsxs)(`div`,{className:`item-detail`,children:[(0,d.jsx)(`strong`,{children:e.nombre}),(0,d.jsx)(`span`,{children:z(e.precio*e.qty)})]}),(0,d.jsx)(`button`,{className:`btn-remove`,onClick:()=>N(e.id),children:`×`})]},e.id))}),(0,d.jsxs)(`div`,{className:`cart-summary`,children:[C===`Con Envío`&&(0,d.jsxs)(`div`,{className:`summary-line`,children:[(0,d.jsx)(`span`,{children:`Envío`}),` `,(0,d.jsx)(`span`,{children:`$2.500`})]}),(0,d.jsxs)(`div`,{className:`summary-total`,children:[(0,d.jsx)(`span`,{children:`TOTAL`}),(0,d.jsx)(`span`,{children:z(F())})]})]}),(0,d.jsx)(`button`,{className:`btn btn-primary btn-block create-btn`,disabled:h||y.length===0,onClick:I,children:h?`Creando...`:`🚀 Lanzar Pedido de Prueba`})]}),k&&(0,d.jsxs)(`section`,{className:`pane-section result-section animate-slide-up`,children:[(0,d.jsxs)(`div`,{className:`result-header`,children:[(0,d.jsxs)(`h4`,{children:[`✅ Pedido ID: #`,k.num_confirmacion||k.id.substring(0,9)]}),(0,d.jsx)(`span`,{className:`badge ${k.estado.toLowerCase().replace(` `,`-`)}`,children:k.estado})]}),(0,d.jsxs)(`div`,{className:`status-timeline`,children:[(0,d.jsx)(`h5`,{children:`Simular Estados (Pipeline)`}),(0,d.jsxs)(`div`,{className:`pipeline-btns`,children:[(k.estado===`Pendiente de Pago`||k.estado===`Buscando Repartidor`)&&(0,d.jsx)(`button`,{className:`btn btn-block btn-confirm-pay`,onClick:()=>R(`Confirmado`),children:`✅ Recibir Pago y Marcar como CONFIRMADO`}),(0,d.jsxs)(`div`,{className:`step-group`,children:[(0,d.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>R(`Buscando Repartidor`),disabled:k.estado===`Buscando Repartidor`,children:`🔍 Buscando...`}),(0,d.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>R(`Confirmado`),disabled:k.estado===`Confirmado`,children:`✔️ Confirmado`}),(0,d.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>R(`Preparando`),disabled:k.estado===`Preparando`,children:`🍳 Preparando`}),(0,d.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>R(`Listo`),disabled:k.estado===`Listo`,children:`📦 Listo`}),(0,d.jsx)(`button`,{className:`btn btn-sm`,onClick:()=>R(`En camino`),disabled:k.estado===`En camino`,children:`🏍️ En camino`}),(0,d.jsx)(`button`,{className:`btn btn-sm btn-success`,onClick:()=>R(`Entregado`),disabled:k.estado===`Entregado`,children:`🏁 Entregado`})]})]})]}),(0,d.jsxs)(`div`,{className:`order-health-check`,children:[(0,d.jsx)(`h5`,{children:`Estado en Hojas (Tablas)`}),(0,d.jsxs)(`div`,{className:`health-grid`,children:[(0,d.jsxs)(`div`,{className:`health-item`,children:[(0,d.jsx)(`span`,{className:`label`,children:`En pedidos_general:`}),(0,d.jsx)(`span`,{className:`value status-pill`,children:k.estado})]}),(0,d.jsxs)(`div`,{className:`health-item`,children:[(0,d.jsx)(`span`,{className:`label`,children:`En pedidos_locales:`}),(0,d.jsx)(`span`,{className:`value status-pill`,children:k.locales_info?.[0]?.estado||`N/A`})]})]}),(0,d.jsxs)(`div`,{style:{marginTop:`10px`,fontSize:`0.75rem`,color:`#64748b`},children:[`* La app de tickets debe detectar el cambio a `,(0,d.jsx)(`strong`,{children:`Confirmado`}),` en ambas tablas.`]}),(0,d.jsx)(`button`,{className:`btn btn-link`,onClick:()=>L(k.id),children:`🔄 Sincronizar / Refrescar`})]})]})]})]}),(0,d.jsx)(`style`,{dangerouslySetInnerHTML:{__html:`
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
                    grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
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
                    min-width: 0;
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
                .input-group :is(input, select):not([type="checkbox"]) {
                    width: 100%;
                    min-width: 0;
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
                .config-row.dvoj { grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); }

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
                .item-info span { font-size: 0.8rem; color: #dc2626; font-weight: 700; }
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
                .btn-remove { border: none; background: transparent; color: #64748b; cursor: pointer; font-size: 1.2rem; }
                .btn-remove:hover { color: #dc2626; }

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

                .btn-link { background: none; border: none; color: #dc2626; font-size: 0.75rem; text-decoration: underline; margin-top: 10px; cursor: pointer; }

                .placeholder-text { text-align: center; color: #64748b; font-style: italic; padding: 20px; }

                @media (max-width: 1024px) {
                    .pruebas-grid { grid-template-columns: 1fr; }
                }
            `}}),(0,d.jsx)(m,{}),(0,d.jsx)(p,{})]})},p=()=>{let[e,t]=(0,u.useState)([]),[r,i]=(0,u.useState)({name:`Promo 5% Reintegro`,type:`earn`,value:5,min_order_amount:8e3,expiry_days:5,active:!0}),a=async()=>{try{t(await c.getWalletCampaigns())}catch{n.error(`Error al cargar campañas`)}};(0,u.useEffect)(()=>{a()},[]);let o=async()=>{try{await c.upsertWalletCampaign(r),n.success(`Campaña guardada`),a(),i({name:``,type:`earn`,value:0,min_order_amount:0,expiry_days:7,active:!0})}catch{n.error(`Error al guardar`)}},s=async e=>{if(window.confirm(`¿Eliminar campaña?`))try{await c.deleteWalletCampaign(e),n.success(`Eliminado`),a()}catch{n.error(`Error al eliminar`)}},f=e=>{i(e),window.scrollTo({top:document.body.scrollHeight,behavior:`smooth`})};return(0,d.jsxs)(`section`,{className:`pane-section wallet-config-box`,style:{marginTop:`25px`,background:`#fff`},children:[(0,d.jsx)(`h3`,{children:`⚙️ Configuración de Créditos (Marketing)`}),(0,d.jsxs)(`div`,{className:`campaign-form`,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(200px, 100%), 1fr))`,gap:`15px`,marginBottom:`25px`,padding:`15px`,background:`#f8fafc`,borderRadius:`12px`},children:[(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Nombre de la Campaña`}),(0,d.jsx)(`input`,{type:`text`,value:r.name,onChange:e=>i({...r,name:e.target.value}),placeholder:`Ej: Promo Reintegro 5%`})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Porcentaje Reintegro (%)`}),(0,d.jsx)(`input`,{type:`number`,value:r.value,onChange:e=>i({...r,value:Number(e.target.value)})})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Mínimo de Compra ($)`}),(0,d.jsx)(`input`,{type:`number`,value:r.min_order_amount,onChange:e=>i({...r,min_order_amount:Number(e.target.value)})})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Tope máximo de reintegro ($)`}),(0,d.jsx)(`input`,{type:`number`,value:r.max_cap,onChange:e=>i({...r,max_cap:Number(e.target.value)}),placeholder:`Ej: 500`})]}),(0,d.jsxs)(`div`,{className:`input-group`,children:[(0,d.jsx)(`label`,{children:`Días de Vencimiento`}),(0,d.jsx)(`input`,{type:`number`,value:r.expiry_days,onChange:e=>i({...r,expiry_days:Number(e.target.value)})})]}),(0,d.jsxs)(`div`,{className:`input-group`,style:{flexDirection:`row`,alignItems:`center`,gap:`10px`},children:[(0,d.jsx)(`input`,{type:`checkbox`,checked:r.active,onChange:e=>i({...r,active:e.target.checked}),id:`camp-active`}),(0,d.jsx)(`label`,{htmlFor:`camp-active`,style:{marginBottom:0},children:`Campaña Activa`})]}),(0,d.jsxs)(`div`,{style:{alignSelf:`end`},children:[(0,d.jsx)(`button`,{className:`btn btn-primary`,onClick:o,style:{width:`100%`,padding:`10px`},children:r.id?`Actualizar Campaña`:`Crear Nueva Campaña`}),r.id&&(0,d.jsx)(`button`,{className:`btn btn-link`,onClick:()=>i({name:``,type:`earn`,value:0,min_order_amount:0,expiry_days:7,active:!0}),children:`Cancelar Edición`})]})]}),(0,d.jsxs)(l,{caja:`campaigns-list`,style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.85rem`},children:[(0,d.jsx)(`thead`,{children:(0,d.jsxs)(`tr`,{style:{textAlign:`left`,borderBottom:`2px solid #f1f5f9`},children:[(0,d.jsx)(`th`,{style:{padding:`10px`},children:`Campaña`}),(0,d.jsx)(`th`,{children:`Valor`}),(0,d.jsx)(`th`,{children:`Mínimo`}),(0,d.jsx)(`th`,{children:`Vencimiento`}),(0,d.jsx)(`th`,{children:`Estado`}),(0,d.jsx)(`th`,{children:`Acciones`})]})}),(0,d.jsx)(`tbody`,{children:e.map(e=>(0,d.jsxs)(`tr`,{style:{borderBottom:`1px solid #f1f5f9`},children:[(0,d.jsx)(`td`,{style:{padding:`10px`},children:(0,d.jsx)(`strong`,{children:e.name})}),(0,d.jsxs)(`td`,{children:[e.value,`%`]}),(0,d.jsxs)(`td`,{children:[`$`,e.min_order_amount?.toLocaleString()]}),(0,d.jsxs)(`td`,{children:[e.expiry_days,` días`]}),(0,d.jsx)(`td`,{children:(0,d.jsx)(`span`,{style:{color:e.active?`#047857`:`#dc2626`,fontWeight:`bold`},children:e.active?`ACTIVA`:`PAUSADA`})}),(0,d.jsxs)(`td`,{children:[(0,d.jsx)(`button`,{className:`btn-add`,onClick:()=>f(e),style:{marginRight:`5px`},children:`✎`}),(0,d.jsx)(`button`,{className:`btn-add`,onClick:()=>s(e.id),style:{color:`#dc2626`},children:`🗑️`})]})]},e.id))})]})]})},m=()=>{let[e,t]=(0,u.useState)(null),[n,r]=(0,u.useState)(!0);return(0,u.useEffect)(()=>{(async()=>{try{t(await c.getAdminWalletStats())}catch(e){console.error(e)}finally{r(!1)}})()},[]),n?null:(0,d.jsxs)(`section`,{className:`pane-section wallet-admin-box`,style:{marginTop:`25px`,border:`1px solid #bbf7d0`,background:`#f0fdf4`},children:[(0,d.jsx)(`h3`,{style:{borderBottomColor:`#bbf7d0`,color:`#166534`},children:`📊 Métricas de Billetera (Total Sistema)`}),(0,d.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(150px, 100%), 1fr))`,gap:`20px`},children:[(0,d.jsxs)(`div`,{className:`stat-card`,children:[(0,d.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Crédito Generado (Earn)`}),(0,d.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#166534`},children:[`$`,e.totalEarned.toLocaleString(`es-AR`)]})]}),(0,d.jsxs)(`div`,{className:`stat-card`,children:[(0,d.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Crédito Usado (Spend)`}),(0,d.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#dc2626`},children:[`$`,e.totalSpent.toLocaleString(`es-AR`)]})]}),(0,d.jsxs)(`div`,{className:`stat-card`,children:[(0,d.jsx)(`span`,{style:{fontSize:`0.8rem`,color:`#166534`,fontWeight:`bold`},children:`Saldo en Billeteras`}),(0,d.jsxs)(`p`,{style:{fontSize:`1.5rem`,margin:0,fontWeight:`800`,color:`#047857`},children:[`$`,e.balance.toLocaleString(`es-AR`)]})]})]}),(0,d.jsx)(`p`,{style:{fontSize:`0.7rem`,color:`#166534`,marginTop:`15px`,opacity:.8},children:`* Estas métricas son globales de todos los usuarios usando el sistema de crédito.`})]})};export{f as default};
import{r as e}from"./chunk-DECur_0Z.js";import{n as t,t as n}from"./jsx-runtime-CP2iHdEU.js";import{n as r}from"./dist-C8VuGt1s.js";import"./supabase-CVuPpFIO.js";import{Da as i,In as a,_n as o,yn as s}from"./api--9RkLkxM.js";var c=e(t(),1),l=n(),u=()=>{let[e,t]=(0,c.useState)([]),[n,u]=(0,c.useState)(``),[d,f]=(0,c.useState)(`GENERAL`),[p,m]=(0,c.useState)(`Media`),[h,g]=(0,c.useState)(``),[_,v]=(0,c.useState)(!0),[y,b]=(0,c.useState)(new Date),x=[`GENERAL`,`MARKETING`,`LOGISTICA`,`SOPORTE`,`URGENTE`,`SISTEMA`,`OBJETIVO`],S=[`Baja`,`Media`,`Alta`],C=async()=>{try{t(await a())}catch{r.error(`Error al cargar tareas`)}finally{v(!1)}};(0,c.useEffect)(()=>{C()},[]);let w=async i=>{if(i.preventDefault(),n.trim())try{t([await o(n,d,h||null,p),...e]),u(``),g(``),m(`Media`),r.success(`Tarea agregada`)}catch{r.error(`Error al agregar tarea`)}},T=async n=>{let a=n.estado===`Pendiente`?`Completado`:`Pendiente`;try{await i(n.id,a),t(e.map(e=>e.id===n.id?{...e,estado:a}:e))}catch{r.error(`Error al actualizar estado`)}},E=async n=>{if(window.confirm(`¿Eliminar esta tarea?`))try{await s(n),t(e.filter(e=>e.id!==n)),r.success(`Tarea eliminada`)}catch{r.error(`Error al eliminar tarea`)}},D=e=>{switch(e){case`MARKETING`:return`#ec4899`;case`LOGISTICA`:return`#f59e0b`;case`SOPORTE`:return`#06b6d4`;case`URGENTE`:return`#ef4444`;case`SISTEMA`:return`#8b5cf6`;default:return`#64748b`}},O=e=>{switch(e){case`Alta`:return`#ef4444`;case`Media`:return`#f59e0b`;case`Baja`:return`#10b981`;default:return`#64748b`}},k=(e,t)=>new Date(e,t+1,0).getDate(),A=(e,t)=>new Date(e,t,1).getDay();return _?(0,l.jsx)(`div`,{className:`loading-state`,children:`Cargando tareas...`}):(0,l.jsxs)(`div`,{className:`panel-card animate-fade-in admin-tasks-panel`,children:[(0,l.jsx)(`header`,{className:`panel-header`,children:(0,l.jsx)(`h2`,{children:`Tareas Pendientes`})}),(0,l.jsxs)(`div`,{className:`admin-tasks-layout`,children:[(0,l.jsxs)(`div`,{className:`tasks-main-column`,children:[(0,l.jsxs)(`form`,{onSubmit:w,className:`task-form`,children:[(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsx)(`input`,{type:`text`,value:n,onChange:e=>u(e.target.value),placeholder:`Escribir una nueva tarea u objetivo...`,className:`task-input`}),(0,l.jsx)(`select`,{className:`task-type-select`,value:d,onChange:e=>f(e.target.value),title:`Tipo de tarea`,children:x.map(e=>(0,l.jsx)(`option`,{value:e,children:e},e))})]}),(0,l.jsxs)(`div`,{className:`form-group`,children:[(0,l.jsx)(`select`,{className:`task-type-select`,value:p,onChange:e=>m(e.target.value),title:`Prioridad`,children:S.map(e=>(0,l.jsx)(`option`,{value:e,children:e},e))}),(0,l.jsx)(`input`,{type:`date`,value:h,onChange:e=>g(e.target.value),className:`task-input`,title:`Fecha de finalización`}),(0,l.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,style:{minWidth:`120px`},children:`Agregar`})]})]}),(0,l.jsxs)(`div`,{className:`tasks-list`,children:[(0,l.jsx)(`h3`,{className:`section-title`,children:`Tareas y Operaciones`}),e.filter(e=>e.tipo!==`OBJETIVO`).length===0?(0,l.jsx)(`p`,{style:{textAlign:`center`,color:`#94a3b8`,padding:`2rem`},children:`No hay tareas por ahora. ✨`}):e.filter(e=>e.tipo!==`OBJETIVO`).map(e=>(0,l.jsxs)(`div`,{className:`task-item ${e.estado===`Completado`?`completed`:``}`,children:[(0,l.jsxs)(`div`,{className:`task-content`,onClick:()=>T(e),children:[(0,l.jsx)(`div`,{className:`checkbox`,children:e.estado===`Completado`&&`✓`}),(0,l.jsxs)(`div`,{className:`task-info`,children:[(0,l.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,alignItems:`center`},children:[(0,l.jsx)(`span`,{className:`task-type-badge`,style:{backgroundColor:D(e.tipo)},children:e.tipo||`GENERAL`}),(0,l.jsx)(`span`,{className:`task-priority-badge`,style:{border:`1px solid ${O(e.prioridad)}`,color:O(e.prioridad)},children:e.prioridad||`Media`}),e.fecha_finalizacion&&(0,l.jsxs)(`span`,{className:`task-deadline`,children:[`📅 `,new Date(e.fecha_finalizacion).toLocaleDateString()]})]}),(0,l.jsx)(`span`,{className:`task-text`,children:e.tarea})]})]}),(0,l.jsx)(`button`,{className:`delete-task`,onClick:t=>{t.stopPropagation(),E(e.id)},children:`✕`})]},e.id))]})]}),(0,l.jsxs)(`div`,{className:`tasks-sidebar-column`,children:[(0,l.jsxs)(`section`,{className:`sidebar-section`,children:[(0,l.jsx)(`h3`,{className:`section-title`,children:`📅 Calendario`}),(()=>{let t=y.getFullYear(),n=y.getMonth(),r=k(t,n),i=A(t,n),a=[`Enero`,`Febrero`,`Marzo`,`Abril`,`Mayo`,`Junio`,`Julio`,`Agosto`,`Septiembre`,`Octubre`,`Noviembre`,`Diciembre`],o=[];for(let e=0;e<i;e++)o.push((0,l.jsx)(`div`,{className:`calendar-day empty`},`empty-${e}`));for(let i=1;i<=r;i++){let r=`${t}-${String(n+1).padStart(2,`0`)}-${String(i).padStart(2,`0`)}`,a=e.filter(e=>e.fecha_finalizacion===r),s=new Date().toISOString().split(`T`)[0]===r;o.push((0,l.jsxs)(`div`,{className:`calendar-day ${s?`today`:``} ${a.length>0?`has-tasks`:``}`,children:[(0,l.jsx)(`span`,{className:`day-number`,children:i}),(0,l.jsx)(`div`,{className:`day-tasks-dots`,children:a.slice(0,3).map((e,t)=>(0,l.jsx)(`div`,{className:`task-dot`,style:{backgroundColor:D(e.tipo)}},t))})]},i))}return(0,l.jsxs)(`div`,{className:`admin-calendar-widget`,children:[(0,l.jsxs)(`header`,{className:`calendar-header`,children:[(0,l.jsx)(`button`,{onClick:()=>b(new Date(t,n-1)),children:`<`}),(0,l.jsxs)(`span`,{children:[a[n],` `,t]}),(0,l.jsx)(`button`,{onClick:()=>b(new Date(t,n+1)),children:`>`})]}),(0,l.jsxs)(`div`,{className:`calendar-grid`,children:[[`D`,`L`,`M`,`M`,`J`,`V`,`S`].map(e=>(0,l.jsx)(`div`,{className:`calendar-weekday`,children:e},e)),o]})]})})()]}),(0,l.jsxs)(`section`,{className:`sidebar-section`,style:{marginTop:`2rem`},children:[(0,l.jsx)(`h3`,{className:`section-title`,children:`🎯 Objetivos Trimestrales`}),(0,l.jsx)(`div`,{className:`objectives-container`,children:e.filter(e=>e.tipo===`OBJETIVO`).length===0?(0,l.jsx)(`p`,{style:{fontSize:`0.85rem`,color:`#64748b`},children:`No hay objetivos definidos. Agrega uno seleccionando "OBJETIVO" como tipo.`}):e.filter(e=>e.tipo===`OBJETIVO`).map(e=>(0,l.jsxs)(`div`,{className:`objective-card ${e.estado===`Completado`?`completed`:``}`,onClick:()=>T(e),children:[(0,l.jsxs)(`div`,{className:`obj-header`,children:[(0,l.jsx)(`span`,{className:`obj-status-dot`}),(0,l.jsx)(`span`,{style:{fontSize:`0.75rem`,fontWeight:700},children:e.prioridad})]}),(0,l.jsx)(`p`,{className:`obj-text`,children:e.tarea}),(0,l.jsx)(`div`,{className:`obj-footer`,children:(0,l.jsxs)(`span`,{children:[`Finaliza: `,e.fecha_finalizacion?new Date(e.fecha_finalizacion).toLocaleDateString():`Pendiente`]})})]},e.id))})]})]})]}),(0,l.jsx)(`style`,{children:`
                .admin-tasks-panel .admin-tasks-layout {
                    display: grid;
                    grid-template-columns: 1fr 340px;
                    gap: 1.75rem;
                    align-items: start;
                }
                @media (max-width: 960px) {
                    .admin-tasks-panel .admin-tasks-layout { grid-template-columns: 1fr; }
                }
                .admin-tasks-panel .section-title {
                    font-size: 0.74rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.07em;
                    color: #64748b;
                    margin: 0 0 0.9rem 0;
                }
                .admin-tasks-panel .admin-calendar-widget {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    padding: 1rem;
                }
                .admin-tasks-panel .calendar-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 0.85rem;
                    font-weight: 700;
                    font-size: 0.9rem;
                    color: #0f172a;
                }
                .admin-tasks-panel .calendar-header button {
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 6px;
                    color: #334155;
                    cursor: pointer;
                    padding: 4px 10px;
                    font-weight: 600;
                    transition: all 0.15s ease;
                }
                .admin-tasks-panel .calendar-header button:hover {
                    background: #f1f5f9;
                    color: #0f172a;
                }
                .admin-tasks-panel .calendar-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 4px;
                }
                .admin-tasks-panel .calendar-weekday {
                    font-size: 0.7rem;
                    font-weight: 700;
                    color: #64748b;
                    text-align: center;
                    padding-bottom: 6px;
                }
                .admin-tasks-panel .calendar-day {
                    aspect-ratio: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.78rem;
                    font-weight: 500;
                    border-radius: 7px;
                    color: #334155;
                    position: relative;
                }
                .admin-tasks-panel .calendar-day.has-tasks {
                    background: #eef2ff;
                    color: #1e293b;
                    font-weight: 600;
                }
                .admin-tasks-panel .calendar-day.today {
                    border: 1.5px solid #be123c;
                    background: #fff1f2;
                    color: #be123c;
                    font-weight: 700;
                }
                .admin-tasks-panel .day-tasks-dots {
                    display: flex;
                    gap: 2px;
                    margin-top: 2px;
                }
                .admin-tasks-panel .task-dot {
                    width: 4px;
                    height: 4px;
                    border-radius: 50%;
                }

                .admin-tasks-panel .objective-card {
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-left: 3px solid #be123c;
                    border-radius: 10px;
                    padding: 0.9rem 1rem;
                    margin-bottom: 0.75rem;
                    cursor: pointer;
                    transition: all 0.16s ease;
                }
                .admin-tasks-panel .objective-card:hover {
                    background: #ffffff;
                    border-color: #cbd5e1;
                    border-left-color: #be123c;
                    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
                }
                .admin-tasks-panel .objective-card.completed {
                    opacity: 0.6;
                    border-left-color: #10b981;
                }
                .admin-tasks-panel .obj-header {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    margin-bottom: 6px;
                    color: #64748b;
                }
                .admin-tasks-panel .obj-status-dot {
                    width: 7px;
                    height: 7px;
                    border-radius: 50%;
                    background: #be123c;
                }
                .admin-tasks-panel .obj-text {
                    font-size: 0.88rem;
                    color: #0f172a;
                    font-weight: 600;
                    margin: 0;
                    line-height: 1.4;
                }
                .admin-tasks-panel .obj-footer {
                    margin-top: 7px;
                    font-size: 0.72rem;
                    color: #64748b;
                }

                .admin-tasks-panel .task-form {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                    margin-bottom: 1.5rem;
                    padding: 1.1rem;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 10px;
                }
                .admin-tasks-panel .form-group {
                    display: flex;
                    flex-direction: row;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .admin-tasks-panel .task-input {
                    flex: 1;
                    min-width: 180px;
                    padding: 0.58rem 0.85rem;
                    border-radius: 8px;
                    border: 1px solid #cbd5e1;
                    background: #ffffff;
                    color: #0f172a;
                    font-size: 0.88rem;
                }
                .admin-tasks-panel .task-input:focus,
                .admin-tasks-panel .task-type-select:focus {
                    outline: none;
                    border-color: #be123c;
                    box-shadow: 0 0 0 3px rgba(190, 18, 60, 0.12);
                }
                .admin-tasks-panel .task-type-select {
                    padding: 0.58rem 0.85rem;
                    border-radius: 8px;
                    border: 1px solid #cbd5e1;
                    background: #ffffff;
                    color: #0f172a;
                    font-size: 0.86rem;
                    font-weight: 500;
                    cursor: pointer;
                }
                .admin-tasks-panel .task-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0.85rem 1rem;
                    border-radius: 10px;
                    background: #ffffff;
                    border: 1px solid #e2e8f0;
                    margin-bottom: 0.65rem;
                    cursor: pointer;
                    transition: all 0.16s ease;
                }
                .admin-tasks-panel .task-item:hover {
                    border-color: #cbd5e1;
                    background: #f8fafc;
                }
                .admin-tasks-panel .task-item.completed {
                    opacity: 0.6;
                    background: #f8fafc;
                }
                .admin-tasks-panel .task-content {
                    display: flex;
                    align-items: center;
                    gap: 0.9rem;
                    flex: 1;
                }
                .admin-tasks-panel .task-info {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }
                .admin-tasks-panel .task-type-badge {
                    font-size: 0.65rem;
                    font-weight: 700;
                    padding: 2px 7px;
                    border-radius: 5px;
                    width: fit-content;
                    color: #ffffff;
                    letter-spacing: 0.03em;
                }
                .admin-tasks-panel .task-text {
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: #0f172a;
                }
                .admin-tasks-panel .task-item.completed .task-text {
                    text-decoration: line-through;
                    color: #64748b;
                }
                .admin-tasks-panel .checkbox {
                    width: 22px;
                    height: 22px;
                    border-radius: 6px;
                    border: 1.5px solid #cbd5e1;
                    background: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.85rem;
                    font-weight: 700;
                    color: #ffffff;
                    flex-shrink: 0;
                    transition: all 0.15s ease;
                }
                .admin-tasks-panel .task-item:hover .checkbox {
                    border-color: #be123c;
                }
                .admin-tasks-panel .task-item.completed .checkbox {
                    background: #059669;
                    border-color: #059669;
                    color: #ffffff;
                }
                .admin-tasks-panel .delete-task {
                    background: transparent;
                    border: none;
                    color: #94a3b8;
                    font-size: 1rem;
                    cursor: pointer;
                    padding: 4px 8px;
                    border-radius: 6px;
                    margin-left: 0.75rem;
                    transition: all 0.15s ease;
                }
                .admin-tasks-panel .delete-task:hover {
                    color: #be123c;
                    background: #fff1f2;
                }
                .admin-tasks-panel .task-priority-badge {
                    font-size: 0.62rem;
                    font-weight: 700;
                    padding: 1px 6px;
                    border-radius: 4px;
                    text-transform: uppercase;
                }
                .admin-tasks-panel .task-deadline {
                    font-size: 0.72rem;
                    color: #64748b;
                    font-variant-numeric: tabular-nums;
                }
            `})]})};export{u as default};
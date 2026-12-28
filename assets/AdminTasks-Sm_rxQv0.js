import{r as e}from"./chunk-DECur_0Z.js";import{t}from"./react-DYpzXrK8.js";import{n}from"./dist-DEz34_E_.js";import"./Servicio-Cz60BhId.js";import{t as r}from"./jsx-runtime-BvLZGn4F.js";import"./MomentoArgentino-C8EarEDB.js";import{t as i}from"./tareas-B9SCfyGB.js";import{n as a}from"./fechas-D5ES38GN.js";var o=e(t(),1),s=r(),c=()=>{let[e,t]=(0,o.useState)([]),[r,c]=(0,o.useState)(``),[l,u]=(0,o.useState)(`GENERAL`),[d,f]=(0,o.useState)(`Media`),[p,m]=(0,o.useState)(``),[h,g]=(0,o.useState)(!0),[_,v]=(0,o.useState)(new Date),y=[`GENERAL`,`MARKETING`,`LOGISTICA`,`SOPORTE`,`URGENTE`,`SISTEMA`,`OBJETIVO`],b=[`Baja`,`Media`,`Alta`],x=async()=>{try{t(await i.getAdminTasks())}catch{n.error(`Error al cargar tareas`)}finally{g(!1)}};(0,o.useEffect)(()=>{x()},[]);let S=async a=>{if(a.preventDefault(),r.trim())try{t([await i.createAdminTask(r,l,p||null,d),...e]),c(``),m(``),f(`Media`),n.success(`Tarea agregada`)}catch{n.error(`Error al agregar tarea`)}},C=async r=>{let a=r.estado===`Pendiente`?`Completado`:`Pendiente`;try{await i.updateAdminTaskStatus(r.id,a),t(e.map(e=>e.id===r.id?{...e,estado:a}:e))}catch{n.error(`Error al actualizar estado`)}},w=async r=>{if(window.confirm(`¿Eliminar esta tarea?`))try{await i.deleteAdminTask(r),t(e.filter(e=>e.id!==r)),n.success(`Tarea eliminada`)}catch{n.error(`Error al eliminar tarea`)}},T=e=>{switch(e){case`MARKETING`:return`#ec4899`;case`LOGISTICA`:return`#f59e0b`;case`SOPORTE`:return`#06b6d4`;case`URGENTE`:return`#ef4444`;case`SISTEMA`:return`#8b5cf6`;default:return`#64748b`}},E=e=>{switch(e){case`Alta`:return`#ef4444`;case`Media`:return`#f59e0b`;case`Baja`:return`#10b981`;default:return`#64748b`}},D=(e,t)=>new Date(e,t+1,0).getDate(),O=(e,t)=>new Date(e,t,1).getDay();return h?(0,s.jsx)(`div`,{className:`loading-state`,children:`Cargando tareas...`}):(0,s.jsxs)(`div`,{className:`panel-card animate-fade-in admin-tasks-panel`,children:[(0,s.jsx)(`header`,{className:`panel-header`,children:(0,s.jsx)(`h2`,{children:`Tareas Pendientes`})}),(0,s.jsxs)(`div`,{className:`admin-tasks-layout`,children:[(0,s.jsxs)(`div`,{className:`tasks-main-column`,children:[(0,s.jsxs)(`form`,{onSubmit:S,className:`task-form`,children:[(0,s.jsxs)(`div`,{className:`form-group`,children:[(0,s.jsx)(`input`,{type:`text`,value:r,onChange:e=>c(e.target.value),placeholder:`Escribir una nueva tarea u objetivo...`,className:`task-input`}),(0,s.jsx)(`select`,{className:`task-type-select`,value:l,onChange:e=>u(e.target.value),title:`Tipo de tarea`,children:y.map(e=>(0,s.jsx)(`option`,{value:e,children:e},e))})]}),(0,s.jsxs)(`div`,{className:`form-group`,children:[(0,s.jsx)(`select`,{className:`task-type-select`,value:d,onChange:e=>f(e.target.value),title:`Prioridad`,children:b.map(e=>(0,s.jsx)(`option`,{value:e,children:e},e))}),(0,s.jsx)(`input`,{type:`date`,value:p,onChange:e=>m(e.target.value),className:`task-input`,title:`Fecha de finalización`}),(0,s.jsx)(`button`,{type:`submit`,className:`btn btn-primary`,style:{minWidth:`120px`},children:`Agregar`})]})]}),(0,s.jsxs)(`div`,{className:`tasks-list`,children:[(0,s.jsx)(`h3`,{className:`section-title`,children:`Tareas y Operaciones`}),e.filter(e=>e.tipo!==`OBJETIVO`).length===0?(0,s.jsx)(`p`,{style:{textAlign:`center`,color:`#64748b`,padding:`2rem`},children:`No hay tareas por ahora. ✨`}):e.filter(e=>e.tipo!==`OBJETIVO`).map(e=>(0,s.jsxs)(`div`,{className:`task-item ${e.estado===`Completado`?`completed`:``}`,children:[(0,s.jsxs)(`div`,{className:`task-content`,onClick:()=>C(e),children:[(0,s.jsx)(`div`,{className:`checkbox`,children:e.estado===`Completado`&&`✓`}),(0,s.jsxs)(`div`,{className:`task-info`,children:[(0,s.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,alignItems:`center`},children:[(0,s.jsx)(`span`,{className:`task-type-badge`,style:{backgroundColor:T(e.tipo)},children:e.tipo||`GENERAL`}),(0,s.jsx)(`span`,{className:`task-priority-badge`,style:{border:`1px solid ${E(e.prioridad)}`,color:E(e.prioridad)},children:e.prioridad||`Media`}),e.fecha_finalizacion&&(0,s.jsxs)(`span`,{className:`task-deadline`,children:[`📅 `,new Date(e.fecha_finalizacion).toLocaleDateString()]})]}),(0,s.jsx)(`span`,{className:`task-text`,children:e.tarea})]})]}),(0,s.jsx)(`button`,{className:`delete-task`,onClick:t=>{t.stopPropagation(),w(e.id)},children:`✕`})]},e.id))]})]}),(0,s.jsxs)(`div`,{className:`tasks-sidebar-column`,children:[(0,s.jsxs)(`section`,{className:`sidebar-section`,children:[(0,s.jsx)(`h3`,{className:`section-title`,children:`📅 Calendario`}),(()=>{let t=_.getFullYear(),n=_.getMonth(),r=D(t,n),i=O(t,n),o=[`Enero`,`Febrero`,`Marzo`,`Abril`,`Mayo`,`Junio`,`Julio`,`Agosto`,`Septiembre`,`Octubre`,`Noviembre`,`Diciembre`],c=[];for(let e=0;e<i;e++)c.push((0,s.jsx)(`div`,{className:`calendar-day empty`},`empty-${e}`));for(let i=1;i<=r;i++){let r=`${t}-${String(n+1).padStart(2,`0`)}-${String(i).padStart(2,`0`)}`,o=e.filter(e=>e.fecha_finalizacion===r),l=a()===r;c.push((0,s.jsxs)(`div`,{className:`calendar-day ${l?`today`:``} ${o.length>0?`has-tasks`:``}`,children:[(0,s.jsx)(`span`,{className:`day-number`,children:i}),(0,s.jsx)(`div`,{className:`day-tasks-dots`,children:o.slice(0,3).map((e,t)=>(0,s.jsx)(`div`,{className:`task-dot`,style:{backgroundColor:T(e.tipo)}},t))})]},i))}return(0,s.jsxs)(`div`,{className:`admin-calendar-widget`,children:[(0,s.jsxs)(`header`,{className:`calendar-header`,children:[(0,s.jsx)(`button`,{onClick:()=>v(new Date(t,n-1)),children:`<`}),(0,s.jsxs)(`span`,{children:[o[n],` `,t]}),(0,s.jsx)(`button`,{onClick:()=>v(new Date(t,n+1)),children:`>`})]}),(0,s.jsxs)(`div`,{className:`calendar-grid`,children:[[`D`,`L`,`M`,`M`,`J`,`V`,`S`].map(e=>(0,s.jsx)(`div`,{className:`calendar-weekday`,children:e},e)),c]})]})})()]}),(0,s.jsxs)(`section`,{className:`sidebar-section`,style:{marginTop:`2rem`},children:[(0,s.jsx)(`h3`,{className:`section-title`,children:`🎯 Objetivos Trimestrales`}),(0,s.jsx)(`div`,{className:`objectives-container`,children:e.filter(e=>e.tipo===`OBJETIVO`).length===0?(0,s.jsx)(`p`,{style:{fontSize:`0.85rem`,color:`#64748b`},children:`No hay objetivos definidos. Agregá uno seleccionando "OBJETIVO" como tipo.`}):e.filter(e=>e.tipo===`OBJETIVO`).map(e=>(0,s.jsxs)(`div`,{className:`objective-card ${e.estado===`Completado`?`completed`:``}`,onClick:()=>C(e),children:[(0,s.jsxs)(`div`,{className:`obj-header`,children:[(0,s.jsx)(`span`,{className:`obj-status-dot`}),(0,s.jsx)(`span`,{style:{fontSize:`0.75rem`,fontWeight:700},children:e.prioridad})]}),(0,s.jsx)(`p`,{className:`obj-text`,children:e.tarea}),(0,s.jsx)(`div`,{className:`obj-footer`,children:(0,s.jsxs)(`span`,{children:[`Finaliza: `,e.fecha_finalizacion?new Date(e.fecha_finalizacion).toLocaleDateString():`Pendiente`]})})]},e.id))})]})]})]}),(0,s.jsx)(`style`,{children:`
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
                    color: #64748b;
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
            `})]})};export{c as default};
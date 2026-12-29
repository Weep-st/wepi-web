import{i as e,t}from"./Servicio-Cz60BhId.js";import{t as n}from"./defineProperty-Df_FyI5P.js";import{t as r}from"./funciones-C-LKgIJK.js";var i=`
  <div style="text-align: center; margin: 20px 0 30px 0;">
      <img src="https://i.postimg.cc/Sx8C1DWh/2.png"
            alt="Wepi" width="120" style="border-radius:12px;">
  </div>
  <hr style="border:0; border-top:2px solid #d32f2f; margin:30px 0;">
`,a=class extends t{async repartidorUpdateOneSignalId(e,t){if(!t||typeof t!=`string`)return{success:!1};let{error:n}=await this.db.from(`repartidores`).update({onesignal_id:t}).eq(`id`,e);if(n)throw console.error(`❌ Error actualizando OneSignal ID en DB:`,n),Error(n.message);return{success:!0}}async repartidorUpdateFcmToken(e,t){if(!t||typeof t!=`string`)return{success:!1};let{error:n}=await this.db.from(`repartidores`).update({fcm_token:t}).eq(`id`,e);if(n)throw console.error(`❌ Error actualizando FCM Token en DB:`,n),Error(n.message);return{success:!0}}async anotarNavegador(e,t,n){let{error:r}=await this.db.from(e).update({onesignal_id:n}).eq(`id`,t).is(`onesignal_id`,null);if(r)throw Error(r.message)}async localUpdateOneSignalId(e,t){if(!t||typeof t!=`string`)return{success:!1};let{data:n,error:r}=await this.db.from(`locales`).select(`onesignal_id`).eq(`id`,e).single();if(r)return console.error(`Error fetching local for OneSignal:`,r),{success:!1};let i=[];n?.onesignal_id&&(i=n.onesignal_id.split(`,`).map(e=>e.trim()).filter(Boolean)),i.includes(t)||i.push(t),i.length>5&&(i=i.slice(-5));let a=i.join(`,`),{error:o}=await this.db.from(`locales`).update({onesignal_id:a}).eq(`id`,e);if(o)throw console.error(`Error updating Local OneSignal ID:`,o),Error(o.message);return{success:!0}}async localUpdateFcmToken(e,t){if(!t||typeof t!=`string`)return{success:!1};try{let{data:n,error:r}=await this.db.from(`locales`).select(`fcm_token`).eq(`id`,e).maybeSingle();if(r)return console.warn(`Columna fcm_token quizás no disponible aún en locales:`,r.message),{success:!1};let i=[];n?.fcm_token&&(i=n.fcm_token.split(`,`).map(e=>e.trim()).filter(Boolean)),i.includes(t)||i.push(t),i.length>5&&(i=i.slice(-5));let a=i.join(`,`),{error:o}=await this.db.from(`locales`).update({fcm_token:a}).eq(`id`,e);return o?(console.warn(`Error guardando fcm_token en locales:`,o.message),{success:!1}):{success:!0}}catch(e){return console.warn(`Excepción guardando fcm_token en locales:`,e.message),{success:!1}}}async usuarioUpdateFcmToken(e,t){if(!t||typeof t!=`string`)return{success:!1};try{let{error:n}=await this.db.from(`usuarios`).update({fcm_token:t}).eq(`id`,e);return n?(console.warn(`Error guardando fcm_token en usuarios:`,n.message),{success:!1}):{success:!0}}catch{return{success:!1}}}async localResetOneSignalId(e,t){let{error:n}=await this.db.from(`locales`).update({onesignal_id:t||null}).eq(`id`,e);if(n)throw console.error(`Error resetting Local OneSignal ID:`,n),Error(n.message);return{success:!0}}async usuarioUpdateOneSignalId(e,t){if(!t||typeof t!=`string`)return{success:!1};let{error:n}=await this.db.from(`usuarios`).update({onesignal_id:t}).eq(`id`,e);if(n)throw console.error(`Error updating User OneSignal ID:`,n),Error(n.message);return{success:!0}}async notifyLocalsAboutNewOrder(e,t,n,r,i,a){try{let o={};for(let e of t){let t=e.local_id||`unknown`;o[t]||(o[t]={items:[],nombreLocal:e.local_nombre||`Local`,subtotal:0}),o[t].items.push(e),o[t].subtotal+=Number(e.precio)*(e.cantidad||e.qty||1)}let s=Object.entries(o).map(async([t,o])=>{if(t===`unknown`)return;let{data:s}=await this.db.from(`locales`).select(`email, nombre, onesignal_id, fcm_token`).eq(`id`,t).single();if(s&&s.email){let t=o.items.map(e=>`<tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${e.cantidad||e.qty||1}</td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">
              ${e.nombre}
              ${e.descripcion?`<br/><small style="color: #666; font-style: italic;">${e.descripcion}</small>`:``}
            </td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">$${Number(e.precio).toLocaleString(`es-AR`)}</td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">$${(Number(e.precio)*(e.cantidad||e.qty||1)).toLocaleString(`es-AR`)}</td>
          </tr>`).join(``),c=`
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <div style="text-align: center; margin: 20px 0;">
              <img src="https://pub-9ccf233ac6f348aebf32f1c18a6e9622.r2.dev/wepi-logo.png" alt="Wepi" width="120" style="border-radius:12px;">
            </div>
            <h2 style="color: #9b1913;">¡Nuevo Pedido para ${s.nombre}!</h2>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
              <p style="margin: 5px 0;"><strong>📦 Nro de Pedido:</strong> ${e}</p>
              <p style="margin: 5px 0;"><strong>💳 Método de Pago:</strong> ${a.toUpperCase()}</p>
              <p style="margin: 5px 0;"><strong>🚚 Entrega:</strong> ${r}</p>
              <p style="margin: 5px 0;"><strong>📍 Dirección:</strong> ${n||`Retiro en Local`}</p>
              ${i?`<p style="margin: 5px 0;"><strong>📝 Observaciones:</strong> ${i}</p>`:``}
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <thead>
                <tr style="background-color: #f1f1f1; border-bottom: 2px solid #ddd;">
                  <th style="padding: 10px; text-align: left;">Cant.</th>
                  <th style="padding: 10px; text-align: left;">Item</th>
                  <th style="padding: 10px; text-align: left;">Precio</th>
                  <th style="padding: 10px; text-align: left;">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                ${t}
              </tbody>
            </table>
            
            <h3 style="text-align: right; color: #2e7d32;">Total Local: $${o.subtotal.toLocaleString(`es-AR`)}</h3>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://wepi.com.ar/comercios" style="background-color: #9b1913; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                Ir a mis pedidos de locales 🖥️
              </a>
            </div>

            <p style="margin-top: 30px; font-size: 16px; color: #d32f2f; text-align: center; font-weight: bold;">
              ⚠️ IMPORTANTE: Tenés que ingresar al panel para ACEPTAR o RECHAZAR este pedido.
            </p>

            <p style="margin-top: 15px; font-size: 14px; color: #666; text-align: center;">
              Por favor, revisá el panel de administración de Wepi para preparar el pedido.<br>
              <strong>Wepi Delivery</strong>
            </p>
          </div>
        `;if(s.onesignal_id){let t=s.onesignal_id.split(`,`).map(e=>e.trim()).filter(Boolean);t.length>0&&this.sendPushNotification({subscriptionIds:t,title:`¡Nuevo Pedido! 🛵`,message:`Recibiste el pedido #${e}. ¡Entrá al panel para aceptarlo!`,url:`https://wepi.com.ar/comercios`,data:{type:`new_order`,pedidoId:e}}).catch(e=>console.error(`Error enviando push a local:`,e))}await this.funciones.invocar(`send-email`,{body:{to:s.email,subject:`¡Nuevo Pedido #${e} en Wepi! 🛵`,htmlBody:c}})}});return await Promise.allSettled(s),{success:!0}}catch(e){return console.error(`Error global enviando notificaciones:`,e),{success:!1,error:e.message}}}async notifyCustomerAboutNewOrder(e,t,n,r,i,a,o){try{if(!a)return;let n=`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="text-align: center; margin: 20px 0;">
          <img src="https://pub-9ccf233ac6f348aebf32f1c18a6e9622.r2.dev/wepi-logo.png" alt="Wepi" width="120" style="border-radius:12px;">
        </div>
        <h2 style="color: #9b1913;">¡Pedido Confirmado! #${e}</h2>
        <p>Hola <strong>${o}</strong>, hemos recibido tu pedido correctamente.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #f1f1f1; border-bottom: 2px solid #ddd;">
              <th style="padding: 10px; text-align: left;">Cant.</th>
              <th style="padding: 10px; text-align: left;">Item</th>
              <th style="padding: 10px; text-align: left;">Precio</th>
              <th style="padding: 10px; text-align: left;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${t.map(e=>`<tr>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${e.cantidad||e.qty||1}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">
          ${e.nombre}
          ${e.descripcion?`<br/><small style="color: #666; font-style: italic;">${e.descripcion}</small>`:``}
        </td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">$${Number(e.precio).toLocaleString(`es-AR`)}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">$${(Number(e.precio)*(e.cantidad||e.qty||1)).toLocaleString(`es-AR`)}</td>
      </tr>`).join(``)}
          </tbody>
        </table>

        <p style="margin-top: 30px; font-size: 14px; color: #666; text-align: center;">
          Podés seguir el estado de tu pedido desde la sección "Mis Pedidos" en la app.<br>
          <strong>¡Gracias por elegir Wepi Delivery!</strong>
        </p>
      </div>
    `;await this.funciones.invocar(`send-email`,{body:{to:a,subject:`Confirmación de Pedido #${e} - Wepi 🛵`,htmlBody:n}})}catch(e){console.error(`Error enviando email al cliente:`,e)}}async notifyDriverAboutPaymentInProgress(e,t){try{let{data:n}=await this.db.from(`repartidores`).select(`onesignal_id, fcm_token`).eq(`id`,t).single(),r=[n?.onesignal_id,n?.fcm_token].flatMap(e=>String(e??``).split(`,`)).map(e=>e.trim()).filter(Boolean);r.length>0&&await this.sendPushNotification({subscriptionIds:[...new Set(r)],title:`¡Pago en curso! 💳`,message:`El cliente del pedido #${String(e).split(`-`).pop()} está completando el pago. Por favor, aguardá un momento.`,url:`https://wepi.com.ar/repartidores`,data:{type:`payment_in_progress`,pedidoId:e}})}catch(e){console.error(`Error notifying driver about payment:`,e)}}async sendPushNotification({subscriptionIds:e,title:t,message:n,data:r,url:i}){try{if(!e||!Array.isArray(e)||e.length===0)return{success:!1,error:`No subscriptionIds provided`};let a=[],o=[];if(e.forEach(e=>{if(!e||typeof e!=`string`)return;let t=e.trim();t&&(t.length===36&&t.includes(`-`)?a.push(t):o.push(t))}),a.length===0&&o.length===0)return{success:!1,error:`No valid tokens provided`};let s=[];a.length>0&&s.push(this.funciones.invocar(`send-push`,{body:{subscriptionIds:a,title:t,message:n,data:r,url:i}})),o.length>0&&s.push(this.funciones.invocar(`send-firebase-push`,{body:{tokens:o,title:t,message:n,data:r,url:i}}));let c=await Promise.allSettled(s),l=!1,u=null;for(let e of c)if(e.status===`fulfilled`){let{data:t,error:n}=e.value;n?u=n.message||JSON.stringify(n):t&&(t.success===!1?u=t.error||`Edge function reportó fallo`:t.data&&t.data.successCount!==void 0&&t.data.successCount===0?u=`FCM falló en todos los dispositivos`:l=!0)}else u=e.reason?.message||`Invocación rechazada`;return l?{success:!0,data:c}:{success:!1,error:u||`Error en entrega de notificaciones push`,data:c}}catch(e){return console.error(`Error in sendPushNotification:`,e),{success:!1,error:e.message}}}async sendFirebasePushNotification({tokens:e,title:t,message:n,data:r,url:i}){try{let{data:a,error:o}=await this.funciones.invocar(`send-firebase-push`,{body:{tokens:e,title:t,message:n,data:r,url:i}});if(o)throw o;return{success:!0,data:a}}catch(e){return console.error(`Error in sendFirebasePushNotification:`,e),{success:!1,error:e.message}}}async notifyDriverAboutNewOrder(e,t,n,r,i,a,o){try{if(!o)return;let s=`NADA (pagado con `+a+`)`;a.toLowerCase()===`efectivo`&&(s=`$`+Number(i).toLocaleString(`es-AR`));let c=`NADA`;a.toLowerCase()===`efectivo`&&(c=`$`+t.reduce((e,t)=>e+Number(t.precio)*(t.cantidad||t.qty||1),0).toLocaleString(`es-AR`));let l=t[0]?.local_id||`Local`,u=`Consultar en panel de locales`;if(l!==`Local`){let{data:e}=await this.db.from(`locales`).select(`direccion`).eq(`id`,l).single();e?.direccion&&(u=e.direccion)}let d=`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="text-align:center; margin: 20px 0;">
          <img src="https://pub-9ccf233ac6f348aebf32f1c18a6e9622.r2.dev/wepi-logo.png" alt="Wepi" width="120" style="border-radius:12px;">
        </div>
        <hr style="border:0; border-top:2px solid #d32f2f; margin:20px 0;">
        <h2 style="color: #9b1913; text-align: center;">¡Nuevo pedido asignado! 🛵</h2>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
          <p style="margin: 5px 0;"><strong>📦 Nro de Pedido:</strong> ${e}</p>
        </div>
        
        <h3 style="color: #2e7d32; margin-top: 20px;">📍 RETIRO</h3>
        <p style="margin: 5px 0;"><strong>Dirección de retiro:</strong> ${u}</p>
        <p style="margin: 5px 0;"><strong>Total a pagar al local:</strong> ${c}</p>
        
        <h3 style="color: #2e7d32; margin-top: 20px;">📍 ENTREGA</h3>
        <p style="margin: 5px 0;"><strong>Dirección de entrega:</strong> ${n||`Retiro en Local`}</p>
        <p style="margin: 5px 0;"><strong>Observaciones:</strong> ${r||`Ninguna`}</p>
        <p style="margin: 5px 0;"><strong>Total a cobrar al cliente:</strong> ${s}</p>
        
        <p style="margin-top: 30px; font-size: 14px; color: #666; text-align: center;">
          Por favor, dirigite a la dirección lo antes posible.<br>
          <strong>¡Gracias por ser parte de Wepi!</strong>
        </p>
      </div>
    `;await this.funciones.invocar(`send-email`,{body:{to:o,subject:`🚚 PEDIDO ASIGNADO #${e} - Wepi`,htmlBody:d}})}catch(e){console.error(`Error enviando email al repartidor:`,e)}}async reavisarRepartidorOrder(e){try{let{error:t}=await this.db.from(`pedidos_locales`).update({updated_at:new Date().toISOString()}).eq(`id`,e);return t&&console.error(`Error updating pedidos_locales updated_at:`,t),{success:!0}}catch(e){return console.error(`Error in reavisarRepartidorOrder:`,e),{success:!1}}}async notifyOrderListo(e,t){try{let n=String(e.tipoEntrega).toLowerCase().includes(`env`)||String(e.tipoEntrega).toLowerCase()===`con envío`,r=``,a=``,o=``;if(n&&(r=`bajoneando.st@gmail.com`,a=`¡Pedido listo para envío! #${e.idPedido}`,o=`
        ${i}
        <h2 style="color:#d32f2f; text-align:center;">Pedido listo para retiro</h2>
        <p><strong>Cliente:</strong> ${e.nombreCliente}</p>
        <p><strong>Dirección Entrega:</strong> ${e.direccion}</p>
        <p><strong>Observaciones:</strong> ${e.observaciones||`Ninguna`}</p>
        <p><strong>Local:</strong> ${t}</p>
        <p style="font-weight:bold; color:#d32f2f;">
            Coordinar retiro lo antes posible.
        </p>
      `,await this.funciones.invocar(`send-email`,{body:{to:r,subject:a,htmlBody:o}})),!n&&e.usuario_id){let{data:n}=await this.db.from(`usuarios`).select(`onesignal_id`).eq(`id`,e.usuario_id).single();if(n?.onesignal_id){let r=`Ya podés pasar a retirarlo en ${t}.`;await this.sendFirebasePushNotification({tokens:[n.onesignal_id],title:`¡Tu pedido está listo para retirar!`,message:r,url:`https://wepi.com.ar/mis-pedidos`,data:{type:`order_listo`,pedidoId:e.idPedido}})}}return{success:!0}}catch(e){return console.error(`Error in notifyOrderListo:`,e),{success:!1,error:e.message}}}async notifyOrderRetirado(e){try{if(e.usuario_id){let{data:t}=await this.db.from(`usuarios`).select(`onesignal_id`).eq(`id`,e.usuario_id).single();t?.onesignal_id&&await this.sendFirebasePushNotification({tokens:[t.onesignal_id],title:`¡Tu pedido está en camino!`,message:`Nuestro repartidor ya retiró tu pedido, en minutos llega a tu dirección.`,url:`https://wepi.com.ar/mis-pedidos`,data:{type:`order_retirado`,pedidoId:e.idPedido||e.id}})}return{success:!0}}catch(e){return console.error(`Error in notifyOrderRetirado:`,e),{success:!1,error:e.message}}}async notifyOrderEntregado(e){try{if(e.usuario_id){let{data:t}=await this.db.from(`usuarios`).select(`onesignal_id`).eq(`id`,e.usuario_id).single();t?.onesignal_id&&await this.sendFirebasePushNotification({tokens:[t.onesignal_id],title:`¡Pedido Entregado! 🎉`,message:`Esperamos que disfrutes tu pedido. ¡No olvides calificar tu experiencia! Gracias por elegirnos`,url:`https://wepi.com.ar/mis-pedidos`,data:{type:`order_entregado`,pedidoId:e.idPedido}})}return{success:!0}}catch(e){return console.error(`Error in notifyOrderEntregado:`,e),{success:!1,error:e.message}}}async notifyOrderRechazado(e,t=``){try{if(e.usuario_id){let{data:n}=await this.db.from(`usuarios`).select(`onesignal_id`).eq(`id`,e.usuario_id).single();if(n?.onesignal_id){let r=t&&t.toLowerCase().includes(`repartidor`),i=r?`No encontramos repartidor para tu pedido 🛵`:`Pedido Cancelado ❌`,a=r?`Podés intentar en unos minutos con un solo clic desde el menú Mis Pedidos. TOCÁ PARA REPETIR`:`Lamentablemente tu pedido fue rechazado por el local. Motivo: ${t}`;await this.sendFirebasePushNotification({tokens:[n.onesignal_id],title:i,message:a,url:`https://wepi.com.ar/mis-pedidos`,data:{type:`order_rechazado`,pedidoId:e.idPedido}})}}return{success:!0}}catch(e){return console.error(`Error in notifyOrderRechazado:`,e),{success:!1,error:e.message}}}async notifyDriverAboutPaymentApproved(e,t){try{if(!t)return;let{data:n}=await this.db.from(`repartidores`).select(`onesignal_id, fcm_token`).eq(`id`,t).single(),r=[n?.onesignal_id,n?.fcm_token].flatMap(e=>String(e??``).split(`,`)).map(e=>e.trim()).filter(Boolean);r.length>0&&await this.sendPushNotification({subscriptionIds:[...new Set(r)],title:`✅ ¡Pago Confirmado! 🚀`,message:`El cliente ya pagó el pedido #${e.split(`-`).pop()}. Ya podés ver los datos y retirar el pedido.`,url:`https://wepi.com.ar/repartidores`,data:{pedidoId:e,type:`payment_confirmed`}})}catch(e){console.error(`Error notifying driver about payment:`,e)}}async getAdminDesktopPushState(e){if(!e)return{enabled:!1,subscriptions:[]};let[{data:t,error:n},{data:r,error:i}]=await Promise.all([this.db.from(`usuarios`).select(`admin_notify_orders`).eq(`id`,e).maybeSingle(),this.db.from(`admin_push_subscriptions`).select(`id, token, device_label, activo, created_at, updated_at`).eq(`usuario_id`,e).eq(`activo`,!0).order(`updated_at`,{ascending:!1})]);if(n)throw Error(n.message);if(i)throw Error(i.message);return{enabled:!!t?.admin_notify_orders,subscriptions:r||[]}}async setAdminNotifyOrders(e,t){if(!e)throw Error(`Usuario inválido`);let{error:n}=await this.db.from(`usuarios`).update({admin_notify_orders:!!t}).eq(`id`,e);if(n)throw Error(n.message);return{success:!0,enabled:!!t}}async registerAdminDesktopPushToken(e,t,n=`Escritorio`){if(!e||!t)throw Error(`Faltan datos de suscripción push`);let r=String(t).trim(),{data:i,error:a}=await this.db.from(`admin_push_subscriptions`).upsert({usuario_id:e,token:r,device_label:String(n||`Escritorio`).slice(0,80),activo:!0,updated_at:new Date().toISOString()},{onConflict:`usuario_id,token`}).select(`id, token, device_label, activo, created_at, updated_at`).single();if(a)throw Error(a.message);return{success:!0,subscription:i}}async removeAdminDesktopPushSubscription(e){if(!e)throw Error(`ID de suscripción inválido`);let{error:t}=await this.db.from(`admin_push_subscriptions`).update({activo:!1,updated_at:new Date().toISOString()}).eq(`id`,e);if(t)throw Error(t.message);return{success:!0}}async sendAdminDesktopTestPush(e,t=null){if(!e)throw Error(`Usuario inválido`);let{data:n,error:r}=await this.funciones.invocar(`send-push`,{body:{adminTestUsuarioId:e,adminTestToken:t||void 0}});if(r)throw Error(r.message);if(!n?.success)throw Error(n?.error||`No se pudo enviar la notificación de prueba`);return n}};n(a,`requiere`,[`db`,`funciones`]);var o=new a({db:e,funciones:r});export{o as servicioNotificaciones};
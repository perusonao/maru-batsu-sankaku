import{F as $,e as k,_ as x,w as F,b as M,i as P,p as q,s as j,C as G,t as v,c as H}from"./index.esm-DgXOSKEp.js";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J="type.googleapis.com/google.protobuf.Int64Value",B="type.googleapis.com/google.protobuf.UInt64Value";function I(e,t){const n={};for(const r in e)e.hasOwnProperty(r)&&(n[r]=t(e[r]));return n}function T(e){if(e==null)return null;if(e instanceof Number&&(e=e.valueOf()),typeof e=="number"&&isFinite(e)||e===!0||e===!1||Object.prototype.toString.call(e)==="[object String]")return e;if(e instanceof Date)return e.toISOString();if(Array.isArray(e))return e.map(t=>T(t));if(typeof e=="function"||typeof e=="object")return I(e,t=>T(t));throw new Error("Data cannot be encoded in JSON: "+e)}function y(e){if(e==null)return e;if(e["@type"])switch(e["@type"]){case J:case B:{const t=Number(e.value);if(isNaN(t))throw new Error("Data cannot be decoded from JSON: "+e);return t}default:throw new Error("Data cannot be decoded from JSON: "+e)}return Array.isArray(e)?e.map(t=>y(t)):typeof e=="function"||typeof e=="object"?I(e,t=>y(t)):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C="functions";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class f extends ${constructor(t,n,r,i,a){super(`${C}/${t}`,n||"",i!=null?{url:i}:void 0),this.details=r,this.cause=a,Object.setPrototypeOf(this,f.prototype)}}function V(e){if(e>=200&&e<300)return"ok";switch(e){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function E(e,t,n,r){let i=V(e),a=i,u;try{const s=t&&t.error;if(s){const o=s.status;if(typeof o=="string"){if(!O[o])return new f("internal",`Unknown backend error status: ${o} [${e}]`,void 0,n,r);i=O[o],a=`Backend error status: ${o}`}const c=s.message;typeof c=="string"&&(a=c),u=s.details,u!==void 0&&(u=y(u))}}catch{}return i==="ok"?null:new f(i,`${a} [${e}]`,u,n,r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X{constructor(t,n,r,i){this.app=t,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,H(t)&&t.settings.appCheckToken&&(this.serverAppAppCheckToken=t.settings.appCheckToken),this.auth=n.getImmediate({optional:!0}),this.messaging=r.getImmediate({optional:!0}),this.auth||n.get().then(a=>this.auth=a,()=>{}),this.messaging||r.get().then(a=>this.messaging=a,()=>{}),this.appCheck||i==null||i.get().then(a=>this.appCheck=a,()=>{})}async getAuthToken(){if(this.auth)try{const t=await this.auth.getToken();return t==null?void 0:t.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(t){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const n=t?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return n.error?null:n.token}return null}async getContext(t){const n=await this.getAuthToken(),r=await this.getMessagingToken(),i=await this.getAppCheckToken(t);return{authToken:n,messagingToken:r,appCheckToken:i}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N="us-central1",Y=/^data: (.*?)(?:\n|$)/;function K(e){let t=null;return{promise:new Promise((n,r)=>{t=setTimeout(()=>{r(new f("deadline-exceeded","deadline-exceeded"))},e)}),cancel:()=>{t&&clearTimeout(t)}}}class W{constructor(t,n,r,i,a=N,u=(...s)=>fetch(...s)){this.app=t,this.fetchImpl=u,this.emulatorOrigin=null,this.contextProvider=new X(t,n,r,i),this.cancelAllRequests=new Promise(s=>{this.deleteService=()=>Promise.resolve(s())});try{const s=new URL(a);this.customDomain=s.origin+(s.pathname==="/"?"":s.pathname),this.region=N}catch{this.customDomain=null,this.region=a}}_delete(){return this.deleteService()}_url(t){const n=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${n}/${this.region}/${t}`:this.customDomain!==null?`${this.customDomain}/${t}`:`https://${this.region}-${n}.cloudfunctions.net/${t}`}}function z(e,t,n){const r=P(t);e.emulatorOrigin=`http${r?"s":""}://${t}:${n}`,r&&q(e.emulatorOrigin+"/backends")}function Q(e,t,n){const r=i=>te(e,t,i,n||{});return r.stream=(i,a)=>re(e,t,i,a),r}function Z(e,t,n){const r=i=>L(e,t,i,n||{});return r.stream=(i,a)=>U(e,t,i,a||{}),r}function R(e){return e.emulatorOrigin&&P(e.emulatorOrigin)?"include":void 0}function b(e,t){return e!=null&&typeof e=="object"&&"name"in e&&e.name==="AbortError"||!!(t!=null&&t.aborted)}async function ee(e,t,n,r,i,a){n["Content-Type"]="application/json";let u;try{u=await r(e,{method:"POST",body:JSON.stringify(t),headers:n,signal:a,credentials:R(i)})}catch(c){if(b(c,a))throw new f("cancelled","Request was cancelled.",void 0,e,c);return{status:0,json:null,error:c}}let s=null,o;try{s=await u.json()}catch(c){if(b(c,a))throw new f("cancelled","Request was cancelled.",void 0,e,c);o=c}return{status:u.status,json:s,error:o}}async function _(e,t){const n={},r=await e.contextProvider.getContext(t.limitedUseAppCheckTokens);return r.authToken&&(n.Authorization="Bearer "+r.authToken),r.messagingToken&&(n["Firebase-Instance-ID-Token"]=r.messagingToken),r.appCheckToken!==null&&(n["X-Firebase-AppCheck"]=r.appCheckToken),n}function te(e,t,n,r){const i=e._url(t);return L(e,i,n,r)}async function L(e,t,n,r){n=T(n);const i={data:n},a=await _(e,r),u=r.timeout||7e4,s=K(u);let o;try{o=await Promise.race([ee(t,i,a,e.fetchImpl,e,r.signal),s.promise,e.cancelAllRequests])}finally{s.cancel()}if(!o)throw new f("cancelled","Firebase Functions instance was deleted.");const c=E(o.status,o.json,t,o.error);if(c)throw c;if(!o.json)throw new f("internal","Response is not valid JSON object.",void 0,t,o.error);let d=o.json.data;if(typeof d>"u"&&(d=o.json.result),typeof d>"u")throw new f("internal","Response is missing data field.",void 0,t);return{data:y(d)}}function re(e,t,n,r){const i=e._url(t);return U(e,i,n,r||{})}async function U(e,t,n,r){var p;n=T(n);const i={data:n},a=await _(e,r);a["Content-Type"]="application/json",a.Accept="text/event-stream";let u;try{u=await e.fetchImpl(t,{method:"POST",body:JSON.stringify(i),headers:a,signal:r==null?void 0:r.signal,credentials:R(e)})}catch(h){if(b(h,r==null?void 0:r.signal)){const g=new f("cancelled","Request was cancelled.",void 0,t,h);return{data:Promise.reject(g),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(g)}}}}}}const m=E(0,null,t,h);return{data:Promise.reject(m),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(m)}}}}}}let s,o;const c=()=>{var m;const h=new f("cancelled","Request was cancelled.",void 0,t,(m=r==null?void 0:r.signal)==null?void 0:m.reason);o(h)},d=new Promise((h,m)=>{s=g=>{var A;(A=r==null?void 0:r.signal)==null||A.removeEventListener("abort",c),h(g)},o=g=>{var A;(A=r==null?void 0:r.signal)==null||A.removeEventListener("abort",c),m(g)}});(p=r==null?void 0:r.signal)==null||p.addEventListener("abort",c,{once:!0});const l=u.body.getReader(),w=ne(l,s,o,r==null?void 0:r.signal,t);return{stream:{[Symbol.asyncIterator](){const h=w.getReader();return{async next(){const{value:m,done:g}=await h.read();return{value:m,done:g}},async return(){return await h.cancel(),{done:!0,value:void 0}}}}},data:d}}function ne(e,t,n,r,i){const a=(s,o)=>{const c=s.match(Y);if(!c)return;const d=c[1];try{const l=JSON.parse(d);if("result"in l){t(y(l.result));return}if("message"in l){o.enqueue(y(l.message));return}if("error"in l){const w=E(0,l,i);o.error(w),n(w);return}}catch(l){if(l instanceof f){o.error(l),n(l);return}}},u=new TextDecoder;return new ReadableStream({start(s){let o="";return c();async function c(){if(r!=null&&r.aborted){const d=new f("cancelled","Request was cancelled",void 0,i,r.reason);return s.error(d),n(d),Promise.resolve()}try{const{value:d,done:l}=await e.read();if(l){o.trim()&&a(o.trim(),s),s.close();return}if(r!=null&&r.aborted){const p=new f("cancelled","Request was cancelled",void 0,i,r.reason);s.error(p),n(p),await e.cancel();return}o+=u.decode(d,{stream:!0});const w=o.split(`
`);o=w.pop()||"";for(const p of w)p.trim()&&a(p.trim(),s);return c()}catch(d){const l=d instanceof f?d:E(0,null,i,d);s.error(l),n(l)}}},cancel(){return e.cancel()}})}const S="@firebase/functions",D="0.15.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ie="auth-internal",se="app-check-internal",ae="messaging-internal";function oe(e){const t=(n,{instanceIdentifier:r})=>{const i=n.getProvider("app").getImmediate(),a=n.getProvider(ie),u=n.getProvider(ae),s=n.getProvider(se);return new W(i,a,u,s,r)};j(new G(C,t,"PUBLIC").setMultipleInstances(!0)),v(S,D,e),v(S,D,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function le(e=M(),t=N){const r=x(k(e),C).getImmediate({identifier:t}),i=F("functions");return i&&ce(r,...i),r}function ce(e,t,n){z(k(e),t,n)}function de(e,t,n){return Q(k(e),t,n)}function fe(e,t,n){return Z(k(e),t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */oe();export{f as FunctionsError,ce as connectFunctionsEmulator,le as getFunctions,de as httpsCallable,fe as httpsCallableFromURL};

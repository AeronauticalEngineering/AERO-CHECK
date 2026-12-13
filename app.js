// เปลี่ยนเฉพาะ URL ด้านล่างเป็น Web app URL ที่ลงท้ายด้วย /exec
const API_URL = 'https://script.google.com/macros/s/AKfycbzmk8J2Dr8H4J0fY5Tydd4rXcEpqiBOwgXBImYDqoG00NKC9KUpMk3su4twGVL7NU4tug/exec';
const $=s=>document.querySelector(s),out=$('article'),msg=$('#msg')
let serial=0
$('input').oninput=()=>{serial++;out.hidden=true;msg.textContent=''}
$('form').onsubmit=async ev=>{
 ev.preventDefault()
 const q=$('input').value.trim(),token=++serial
 out.hidden=true;msg.textContent='กำลังค้นหา…'
 function show(r){
 if(token!==serial)return
 if(typeof r==='string'){msg.textContent=r;return}
 msg.textContent=''
 $('h2').textContent=r[2]||'รอยืนยันชื่อ'
 $('p').textContent='เลขที่สมัคร '+r[1]+'   ·   ลำดับ '+r[0]
 $('em').textContent=r[7]
 document.querySelectorAll('span').forEach((el,i)=>el.textContent=r[3+2*i]||'รอยืนยันวันสอบ')
 document.querySelectorAll('strong').forEach((el,i)=>el.textContent=r[4+2*i]?r[4+2*i]+' น.':'รอยืนยัน')
 out.hidden=false
 }
 function fail(){show('เชื่อมต่อไม่ได้ กรุณาลองใหม่')}
 if (!API_URL.endsWith('/exec')) return show('กรุณาตั้งค่า API_URL ใน app.js ก่อนใช้งาน')
 if (!q) return show('กรุณากรอกชื่อหรือเลขที่สมัคร')
 const controller = new AbortController()
 const timer = setTimeout(() => controller.abort(), 20000)
 try {
   const response = await fetch(API_URL, {
     method: 'POST',
     body: new URLSearchParams({q}),
     credentials: 'omit',
     signal: controller.signal,
     referrerPolicy: 'no-referrer'
   })
   if (!response.ok) throw new Error('HTTP')
   const result = await response.json()
   if (typeof result !== 'string' && !(Array.isArray(result) && result.length === 8)) throw new Error('Format')
   show(result)
 } catch (_) {
   fail()
 } finally {
   clearTimeout(timer)
 }
}

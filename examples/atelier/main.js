const world=new URLSearchParams(location.search).get('world')
const kit=import.meta.env.MODE==='kit'
if(kit) document.querySelector('a[href="?world=sierra"]').remove()
if(!kit && (world==='river'||world==='sierra')) import('./sierra/host.jsx')
else if(world==='time') import('./time.js')
else import('./lamp.js')

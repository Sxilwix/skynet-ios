const msg=document.getElementById('message'), urlbox=document.getElementById('urlbox');
const responses={
 defense:"Centre de défense :\n1. Active les mises à jour automatiques d’iOS.\n2. Utilise un code robuste et Face ID.\n3. Active l’authentification à deux facteurs pour ton compte Apple.\n4. Vérifie Réglages > Général > VPN et gestion de l’appareil. Ne supprime rien si tu ne sais pas à quoi cela sert.",
 privacy:"Confidentialité :\n• Révise les autorisations de localisation, caméra, micro et photos.\n• Active Localiser mon iPhone.\n• Utilise les clés d’accès ou l’authentification à deux facteurs.\n• Évite les profils de configuration inconnus.",
 lab:"Cyber Lab : simulation défensive.\nScénario : tu reçois un message urgent qui demande ton mot de passe. Réflexe : ne clique pas, ouvre toi-même le site officiel, vérifie l’expéditeur par un autre canal et signale le message."
};
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{
 const a=b.dataset.action; urlbox.hidden=a!=='url';
 msg.textContent=a==='url'?"Colle une adresse web. SKYNET examinera sa structure localement.":responses[a]||"Module prêt.";
}));
document.getElementById('checkurl').addEventListener('click',()=>{
 const raw=document.getElementById('urlinput').value.trim(); let u;
 try{u=new URL(raw)}catch{msg.textContent="Adresse invalide. Entre une URL complète commençant par https://.";return}
 const flags=[];
 if(u.protocol!=='https:')flags.push("Le lien n’utilise pas HTTPS.");
 if(u.username||u.password)flags.push("L’adresse contient des identifiants intégrés.");
 if(u.hostname.includes('xn--'))flags.push("Le domaine utilise un encodage international (punycode) : vérifie attentivement son orthographe.");
 if(u.hostname.split('.').length>4)flags.push("Le nom d’hôte comporte plusieurs sous-domaines.");
 if(u.hostname.length>45)flags.push("Le nom d’hôte est inhabituellement long.");
 msg.textContent=flags.length?"Points à vérifier : "+flags.join(" "):"Aucun indicateur structurel simple détecté. Cela ne prouve PAS que le site est sûr. N’entre jamais de mot de passe si tu as un doute.";
});
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
const r=await fetch('https://store.steampowered.com/api/appdetails?appids=3161310&l=english');
const j=await r.json();
console.log(JSON.stringify(j['3161310'].data.supported_languages));

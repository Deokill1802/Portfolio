// Use the original technology marks whenever the icon service is reachable.
const shortNames = {html5:'5',css3:'3',javascript:'JS',typescript:'TS',react:'⚛',nextjs:'N',tailwindcss:'≈',vitejs:'V',nodejs:'JS',php:'php',python:'Py',java:'Java',spring:'S',supabase:'ϟ',postgresql:'Pg',mariadb:'Ma',sqlite:'SQL',mysql:'My',kotlin:'K',androidstudio:'A',blender:'Bl',godot:'G',unity:'U',csharp:'C#',git:'git',github:'GH',vscode:'⌁',docker:'D'};

export function initProfile() {
  for (const icon of document.querySelectorAll('.profile-logo')) {
    const slug = icon.dataset.logo;
    const fallback = document.createElement('span');
    fallback.className = 'profile-monogram';
    fallback.textContent = shortNames[slug];
    fallback.setAttribute('aria-hidden', 'true');
    icon.addEventListener('error', () => icon.replaceWith(fallback), { once: true });
    icon.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/' + slug + '/' + slug + '-original.svg';
  }
}

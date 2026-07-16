import { useEffect, useState } from 'react';

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="navbar-shell">
      <nav className="navbar" aria-label="Navegação principal">
        <a className="brand" href="#inicio" aria-label="Ir para o início">
          <span aria-hidden="true">&lt;</span>GV<span aria-hidden="true">/&gt;</span>
        </a>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((current) => !current)}
        >
          <span /><span /><span />
        </button>

        <div id="main-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      {open && <button className="nav-backdrop" aria-label="Fechar menu" onClick={() => setOpen(false)} />}
    </header>
  );
}

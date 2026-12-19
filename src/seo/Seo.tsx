import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaDaRota, OG_IMAGE, SITE } from './rotas';

// Atualiza o <head> quando a rota muda DENTRO do app (clique em <Link>).
//
// Isto é a metade fácil do problema. A metade que importa está no build:
// scripts/gerar-html-por-rota.mjs emite um HTML real por rota, porque
// rastreador de rede social (WhatsApp, LinkedIn, Facebook) NÃO executa
// JavaScript e só lê o HTML servido. Se este componente fosse a única
// solução, o card de compartilhamento de /nanda continuaria sendo o da home.
//
// Sem react-helmet de propósito: são cinco tags e uma dependência a menos.

const porNome = (nome: string, valor: string) => {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${nome}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', nome);
    document.head.appendChild(el);
  }
  el.setAttribute('content', valor);
};

const porPropriedade = (prop: string, valor: string) => {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${prop}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', prop);
    document.head.appendChild(el);
  }
  el.setAttribute('content', valor);
};

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaDaRota(pathname);
    const url = SITE + (meta.path === '/' ? '/' : meta.path);

    document.title = meta.title;
    porNome('description', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    porPropriedade('og:title', meta.title);
    porPropriedade('og:description', meta.description);
    porPropriedade('og:url', url);
    porPropriedade('og:image', OG_IMAGE);

    // A tag robots só existe quando precisa existir: sem ela o padrão já é
    // index,follow, e deixar "index,follow" escrito é ruído.
    const robots = document.querySelector('meta[name="robots"]');
    if (meta.noindex) {
      porNome('robots', 'noindex, follow');
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);

  return null;
};

export default Seo;

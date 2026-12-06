# MOLVIRA PHOTO — Próxima etapa para a nova revisão do AdSense

As capturas confirmam o motivo já tratado no diagnóstico: "Conteúdo de baixo valor". O site tem ferramentas, mas falta valor único visível, curadoria contínua e interesse real dos usuários. A etapa crítica (guias nas 13 ferramentas, página de Perguntas Frequentes, 1 livro por página no idioma certo) já está pronta na prévia, sem publicar.

## O que falta antes de pedir a revisão
1. Seção "Guias" com 6 guias práticos em EN/PT/ES (18 páginas), cada um ligado às ferramentas:
   - Tamanhos de imagem para Instagram e WhatsApp
   - JPG, PNG ou WebP: qual escolher
   - Fotos de produto com fundo branco para marketplaces
   - Como reduzir o tamanho de uma foto para e-mail ou formulário
   - Como converter fotos HEIC do iPhone
   - Como proteger fotos com marca-d'água
2. Página Contato mais completa: assuntos comuns (problema, sugestão, privacidade, parcerias), o que informar e prazo de resposta (somente se você informar um prazo real).
3. Na página inicial, um bloco curto "Guias" e um link para as Perguntas Frequentes.
4. Juntar a seção antiga de perguntas com o guia novo nas 5 ferramentas que hoje têm as duas, para não repetir.
5. Sitemap passa a ter 78 endereços, com canonical, hreflang e trilha de navegação.

## Depois de implementar
- Publicar (com sua autorização).
- Aguardar o Search Console mostrar as páginas novas como indexadas (normalmente leva dias ou semanas).
- Só então marcar "Confirmo que corrigi os problemas" e clicar em "Pedir revisão". Não pedir agora: o conteúdo novo ainda não está no ar.

## Preservado
Visual, ferramentas, processamento local, idiomas, Analytics, Search Console, configuração do AdSense e livros.

## Detalhes técnicos
- Guias em src/lib/photo/guides/articles/<lang>.ts; nova chave de rota "guides" no catálogo compartilhado, com slugs por idioma; renderizados pelo servidor.
- Sitemap e breadcrumbs gerados do mesmo catálogo; os testes de contagem são atualizados.

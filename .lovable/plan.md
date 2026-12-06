# MOLVIRA PHOTO — Diagnóstico AdSense ("Conteúdo de baixo valor") e plano de recuperação

## 1. Diagnóstico geral
As 13 ferramentas funcionam localmente e o lado técnico (sitemap com 57 URLs, robots, ads.txt, canonical, hreflang, BreadcrumbList, HTML pelo servidor) está correto. O problema provável é editorial: as páginas de ferramentas são quase só interface. Para um revisor (pessoa ou robô), cada página parece "um campo de upload + anúncios", sem conteúdo próprio.

## 2. Problemas comprovados (verificados hoje no site publicado, versão EN)
- CRÍTICO — Páginas de ferramentas sem conteúdo editorial. Exemplo: em /en/add-text-prices-logos o HTML inteiro é: título, uma frase, rótulos da interface (Add text, Layers, Output format…) e os 4 livros. Não há instruções, exemplos nem perguntas frequentes. As outras 12 ferramentas seguem o mesmo padrão: 250–580 palavras contadas, a maioria interface e anúncios.
- CRÍTICO — Mais texto de anúncio do que de conteúdo nas páginas de ferramentas. Os 4 cartões de livros (cerca de 100 palavras) ficam em todas as 13 ferramentas e na página inicial, com mais o destaque rotativo, e quase igualam o texto útil. Os livros não têm relação com edição de imagens. Isso pesa como "anúncio > conteúdo", critério citado nas políticas de inventário de baixo valor.
- ALTO — Anúncios no idioma errado: na versão EN aparecem títulos em português ("MENTE MILIONÁRIA", "As Rosas que Guardamos"). Dá a impressão de conteúdo sem curadoria.
- ALTO — Não existe página de Perguntas Frequentes própria (/en/faq responde 404). Hoje as dúvidas ficam espalhadas entre Sobre e Privacidade.
- MÉDIO — A página Contato é curta (156 palavras): só o e-mail, sem prazo de resposta, sem assuntos comuns e sem formulário.
- MÉDIO — Não há nada que mostre manutenção contínua: nenhuma data de atualização, nenhuma novidade, nenhum guia.

## 3. Hipóteses ainda não confirmadas (dependem do Google)
- Domínio novo e pouco tráfego de busca (3 visitas do Google em 7 dias) podem pesar como "presença na web". O Google não publica um mínimo.
- A rotação dos anúncios a cada 20 s pode ser vista como inventário que se renova sozinho. Sem evidência direta.
- Indexação: o Search Console ainda mostrava o sitemap como "pendente". Vale conferir em Páginas → Indexadas quantas das 57 entraram. Se forem poucas, o revisor viu pouca coisa.

## 4. Avaliação por grupo de ferramentas
- Básicas (Resize, Crop/Rotate, Convert, Compress, Watermark): funcionam bem e têm 2–3 blocos curtos de explicação. Falta passo a passo, explicação de formatos e FAQ.
- Criação (Text/Prices/Logos, Collage, Instagram, WhatsApp, Product Ad, E-commerce, White Background): editores completos, mas as páginas têm só 1 frase de descrição. São as mais fracas no aspecto editorial.
- Remove Background: funciona (IS-Net local) e tem conteúdo médio.
- Diferencial real e pouco explorado: tudo é processado no aparelho, sem cadastro, com 3 idiomas.

## 5. SEO técnico
Está correto e não é a causa provável: HTTP 200 em todas as páginas, conteúdo no HTML inicial, canonical e hreflang recíprocos, dados estruturados BreadcrumbList, ads.txt correto. Falta só um extra opcional: dados estruturados FAQPage/HowTo depois que o conteúdo existir.

## 6. Institucional
Sobre, Privacidade, Termos e Cookies estão bons (464–1021 palavras, específicos e honestos). Para melhorar: uma FAQ dedicada, um Contato mais completo e a apresentação do responsável/projeto MOLVIRA na página Sobre.

## 7. Publicidade própria
Não viola regras por si só: os links patrocinados estão marcados e não ficam perto dos botões de ação. O problema concreto é a proporção e a relevância (seção 2). Recomendação: em vez de removê-la, reduzir de 4 cartões para 1 por página de ferramenta, mostrar o livro no idioma da página e posicionar sempre depois do conteúdo útil.

## 8. Proposta de enriquecimento (uma etapa única)
Em cada uma das 13 ferramentas, abaixo da interface, sem mexer nela, uma seção "Como usar e dicas" com:
1. Passo a passo de 3–5 passos, específico da ferramenta.
2. "Quando usar" com 2–3 casos reais (loja, Instagram, documento).
3. Dica de formato/qualidade (JPG × PNG × WebP, resolução recomendada por destino).
4. FAQ específica de 3–4 perguntas, em blocos que abrem e fecham.
5. 2–3 links para ferramentas complementares (ex.: Compress → Resize, Convert).
Tamanho estimado: 300–500 palavras úteis por ferramenta, escritas para cada uma, em EN/PT/ES.

## 9. "Academy": opinião
Não recomendo agora uma área educacional grande: ela custa muitos créditos e exige manutenção. Proposta mais eficiente: a seção "Guias" com 6 guias práticos ligados às ferramentas (ex.: "Tamanhos de imagem para Instagram 2026", "JPG, PNG ou WebP?", "Fotos de produto com fundo branco", "Como reduzir o tamanho de foto para e-mail"), nos 3 idiomas (18 páginas). Ela pode crescer depois para uma Academy.

## 10. Prioridade
1. CRÍTICA: conteúdo nas 13 ferramentas e redução/localização dos anúncios.
2. ALTA: página FAQ e conteúdo da página inicial.
3. MÉDIA: 6 guias, Contato reforçado, data "atualizado em".
4. BAIXA: dados estruturados FAQPage/HowTo, ajustes de acessibilidade.

## 11. Créditos (estimativa aproximada)
- Etapa única (itens 1–2 + Contato + data): moderado, por ser sobretudo texto em 3 idiomas, em 1–2 mensagens grandes.
- Guias (item 3): equivalente ou um pouco mais.
Isso pode ser feito em duas aprovações separadas para controlar o custo.

## 12. Nova solicitação ao AdSense
Implementar e publicar. Aguardar a indexação das páginas novas no Search Console (verificar "Páginas indexadas"). Só depois clicar em "Solicitar revisão", sem pressa: reenvios rápidos tendem a repetir a recusa.

## 13. Checklist antes de reenviar
- Cada ferramenta com passo a passo, FAQ e links internos nos 3 idiomas.
- No máximo 1 cartão de livro por página, no idioma certo, após o conteúdo.
- /faq e /guias respondendo 200, no sitemap e com canonical/hreflang.
- Search Console mostrando as páginas novas indexadas.
- ads.txt 200, metatag AdSense presente, Remove Background funcionando.
- Testes e verificação em celular, tablet e computador.

## Classificação
- Exigência oficial do Google: conteúdo único e útil; mais conteúdo que anúncios; navegação clara.
- Boa prática: FAQ, passo a passo, links internos, dados estruturados.
- Sugestão estratégica: Guias/Academy, data de atualização, apresentação do responsável.

## Preservado em qualquer implementação
Visual, ferramentas, processamento local, gratuidade, sem cadastro, idiomas (EN padrão), domínio, Analytics, Search Console, configuração AdSense e livros (só reduzidos/localizados).

## Detalhes técnicos
- Conteúdo novo em arquivos de texto separados por ferramenta (padrão *-copy.ts), renderizado pelo servidor para ser rastreável; blocos que abrem e fecham com <details>.
- Novas rotas localizadas /faq e /guides/<slug> no catálogo compartilhado; sitemap e breadcrumbs atualizados.
- book-advertising: limitar a 1 cartão por página e filtrar por idioma.
- Testes: rotas novas com 200, idiomas e limite de anúncios.

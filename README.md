# DailyFocus para iPhone

As atividades do dia, o calendário e os projetos no iPhone. Sem conta e sem anúncio: tudo fica guardado no próprio aparelho, e depois de instalado funciona sem internet.

## Instalar no iPhone

Precisa do iOS 16 ou mais novo.

1. No **Safari**, abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`
2. Toque em **Compartilhar** (se não estiver à vista, fica no botão de três pontos) e escolha **Adicionar à Tela de Início**.
3. Toque em **Adicionar**. O ícone do DailyFocus aparece junto dos outros aplicativos.

Abra sempre pelo ícone: o que for anotado no Safari não passa para o aplicativo instalado.

## Publicar o link (uma vez só)

1. Crie um repositório **público** no GitHub e envie o conteúdo desta pasta.
2. No repositório, abra **Settings → Pages**.
3. Em **Branch**, escolha `main` e `/ (root)`, e toque em **Save**.

Em um ou dois minutos o link acima começa a funcionar.

## Lembretes

O iPhone não deixa um aplicativo instalado por link agendar avisos. Por isso, quem avisa é o **Calendário** do iPhone:

1. Na engrenagem, em **Lembretes**, escolha os horários.
2. Toque em **Pôr no Calendário** e confirme na janela que o iPhone abrir.

Se um horário mudar, o aplicativo mostra o que falta pôr e o que apagar no Calendário.

## Guardar os dados

Em **Seus dados**, "Guardar uma cópia" abre a folha de compartilhar: escolha **Salvar em Arquivos**. "Trazer uma cópia" lê esse arquivo de volta e aceita também a cópia feita no Android.

Apagar o ícone da Tela de Início apaga os dados junto. Guarde uma cópia antes.

## Mudar o aplicativo

Ao mudar qualquer arquivo de `app/`, aumente a `VERSAO` em `app/sw.js`. Os iPhones que já têm o aplicativo se atualizam sozinhos.

| Pasta | O que tem |
|---|---|
| `app/` | o aplicativo, em HTML, CSS e JavaScript, sem bibliotecas |
| `calendario.html` | a página que põe os lembretes no Calendário |
| `index.html` | leva o link principal para `app/` |

Fonte Ubuntu e ícones Tabler e Lucide: licenças em [app/licencas.txt](app/licencas.txt).

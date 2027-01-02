(function () {
  var idiomas = [['es','🇵🇪','Español'],['zh','🇨🇳','中文'],['en','🇬🇧','English'],['de','🇩🇪','Deutsch'],
    ['pt','🇵🇹','Português'],['no','🇳🇴','Norsk'],['ja','🇯🇵','日本語'],['nl','🇳🇱','Nederlands']];
  // Orden: zh|en|de|pt|no|ja|nl
  var T = {
    'Inicio':'首页|Home|Start|Início|Hjem|ホーム|Home',
    'Servicios':'服务|Services|Service|Serviços|Tjenester|サービス|Diensten',
    'Categorías':'分类|Categories|Kategorien|Categorias|Kategorier|カテゴリー|Categorieën',
    'La botica':'药房|The pharmacy|Die Apotheke|A farmácia|Apoteket|薬局|De apotheek',
    'Atención las 24 horas':'24小时服务|Open 24 hours|24 Stunden geöffnet|Atendimento 24 horas|Døgnåpent|24時間対応|24 uur open',
    'TU BOTICA DE CONFIANZA':'值得信赖的药房|YOUR TRUSTED PHARMACY|IHRE APOTHEKE DES VERTRAUENS|A SUA FARMÁCIA DE CONFIANÇA|DITT TRYGGE APOTEK|信頼の薬局|UW VERTROUWDE APOTHEEK',
    'Tu salud, nuestra prioridad.':'您的健康，我们的首要任务。|Your health, our priority.|Ihre Gesundheit, unsere Priorität.|A sua saúde, a nossa prioridade.|Din helse, vår prioritet.|あなたの健康が最優先。|Uw gezondheid, onze prioriteit.',
    'Explorar categorías':'浏览分类|Browse categories|Kategorien ansehen|Ver categorias|Se kategorier|カテゴリーを見る|Categorieën bekijken',
    'SERVICIOS DE LA BOTICA':'药房服务|PHARMACY SERVICES|SERVICES DER APOTHEKE|SERVIÇOS DA FARMÁCIA|APOTEKETS TJENESTER|薬局のサービス|DIENSTEN VAN DE APOTHEEK',
    'Estamos para ayudarte':'我们乐意帮助您|We are here to help|Wir helfen Ihnen|Estamos aqui para ajudar|Vi hjelper deg|お手伝いします|Wij helpen u',
    'Delivery':'送货上门|Delivery|Lieferung|Entregas|Levering|配達|Bezorging',
    'Emergencias':'紧急服务|Emergencies|Notfälle|Emergências|Nødhjelp|緊急対応|Spoedgevallen',
    'Atención farmacéutica':'药师咨询|Pharmacist advice|Beratung|Atendimento farmacêutico|Farmasøytisk råd|薬剤師相談|Farmaceutisch advies',
    'Ofertas del mes':'本月优惠|Monthly offers|Angebote des Monats|Ofertas do mês|Månedens tilbud|今月のお得情報|Aanbiedingen van de maand',
    'PRODUCTOS DE BOTICA':'药房产品|PHARMACY PRODUCTS|APOTHEKENPRODUKTE|PRODUTOS DE FARMÁCIA|APOTEKVARER|薬局の商品|APOTHEEKPRODUCTEN',
    'Explora nuestras categorías':'浏览我们的分类|Explore our categories|Unsere Kategorien|Explore as categorias|Utforsk kategoriene|カテゴリー一覧|Ontdek onze categorieën',
    'MEDICAMENTOS Y CUIDADO PERSONAL':'药品与个人护理|MEDICINES AND PERSONAL CARE|MEDIKAMENTE UND PFLEGE|MEDICAMENTOS E CUIDADO PESSOAL|LEGEMIDLER OG PLEIE|医薬品とパーソナルケア|MEDICIJNEN EN VERZORGING',
    'Productos para ti':'为您准备的产品|Products for you|Produkte für Sie|Produtos para si|Varer til deg|おすすめ商品|Producten voor u',
    'Buscar':'搜索|Search|Suchen|Pesquisar|Søk|検索|Zoeken',
    'Todos':'全部|All|Alle|Todos|Alle|すべて|Alles',
    'Medicamentos':'药品|Medicines|Medikamente|Medicamentos|Legemidler|医薬品|Medicijnen',
    'Perfumería':'香水|Perfumery|Parfümerie|Perfumaria|Parfyme|香水|Parfumerie',
    'Cosméticos':'化妆品|Cosmetics|Kosmetik|Cosméticos|Kosmetikk|化粧品|Cosmetica',
    'Cuidado personal':'个人护理|Personal care|Körperpflege|Cuidado pessoal|Personlig pleie|パーソナルケア|Persoonlijke verzorging',
    'Suplementos':'保健品|Supplements|Nahrungsergänzung|Suplementos|Kosttilskudd|サプリメント|Supplementen',
    'Accesorios':'配件|Accessories|Zubehör|Acessórios|Tilbehør|アクセサリー|Accessoires',
    'Bebidas energizantes':'能量饮料|Energy drinks|Energydrinks|Bebidas energéticas|Energidrikker|エナジードリンク|Energiedranken',
    'Cuidado bucal':'口腔护理|Oral care|Mundpflege|Higiene oral|Munnpleie|オーラルケア|Mondverzorging',
    'Agregar al pedido':'加入订单|Add to order|Zur Bestellung|Adicionar ao pedido|Legg i bestilling|注文に追加|Toevoegen',
    'Requiere receta médica':'需要处方|Prescription required|Rezeptpflichtig|Requer receita médica|Krever resept|処方箋が必要|Recept vereist',
    'Nuestra botica':'我们的药房|Our pharmacy|Unsere Apotheke|A nossa farmácia|Vårt apotek|当薬局|Onze apotheek',
    'Encuéntranos frente a la Municipalidad de Mollepata':'我们在莫耶帕塔市政府对面|Find us opposite Mollepata Town Hall|Gegenüber dem Rathaus von Mollepata|Em frente à Câmara de Mollepata|Vis-à-vis rådhuset i Mollepata|モジェパタ市役所の向かい|Tegenover het gemeentehuis van Mollepata',
    '¿Qué estás buscando?':'您在找什么？|What are you looking for?|Was suchen Sie?|O que procura?|Hva leter du etter?|何をお探しですか？|Wat zoekt u?'
  };
  // zh|en|de|pt|no|ja|nl
  Object.assign(T, {
'Tu salud, nuestra prioridad':'您的健康至上|Your health first|Ihre Gesundheit zuerst|A sua saúde primeiro|Din helse først|健康第一|Uw gezondheid eerst',
'Mi carrito':'购物车|My cart|Warenkorb|Carrinho|Handlekurv|カート|Winkelwagen',
'Medicamentos y productos de farmacia para tu día a día. Consulta por WhatsApp la disponibilidad y presentación.':'日常药品和药房用品。请通过 WhatsApp 咨询库存和规格。|Everyday medicines and pharmacy products. Ask on WhatsApp about availability and sizes.|Medikamente und Apothekenprodukte für jeden Tag. Fragen Sie per WhatsApp nach Verfügbarkeit.|Medicamentos e produtos de farmácia para o dia a dia. Consulte a disponibilidade por WhatsApp.|Legemidler og apotekvarer til hverdagen. Spør om tilgjengelighet på WhatsApp.|毎日の医薬品と薬局用品。在庫はWhatsAppでお問い合わせください。|Medicijnen en apotheekproducten voor elke dag. Vraag via WhatsApp naar de voorraad.',
'Medicamentos y productos de farmacia':'药品与药房用品|Medicines and pharmacy products|Medikamente und Apothekenprodukte|Medicamentos e produtos de farmácia|Legemidler og apotekvarer|医薬品と薬局用品|Medicijnen en apotheekproducten',
'BIOFARMA · 24 HORAS':'BIOFARMA · 24小时|BIOFARMA · 24 HOURS|BIOFARMA · 24 STUNDEN|BIOFARMA · 24 HORAS|BIOFARMA · 24 TIMER|BIOFARMA · 24時間|BIOFARMA · 24 UUR',
'Atención 24 horas':'24小时服务|24-hour service|24-Stunden-Service|Atendimento 24 horas|Døgnåpen service|24時間対応|24-uurs service',
'Estamos para atenderte':'随时为您服务|We are here for you|Wir sind für Sie da|Estamos ao seu dispor|Vi er her for deg|いつでも対応します|Wij staan voor u klaar',
'Variedad para tu salud':'丰富的健康产品|Variety for your health|Vielfalt für Ihre Gesundheit|Variedade para a sua saúde|Utvalg for helsen|健康のための品揃え|Ruime keuze voor uw gezondheid',
'Medicamentos y suplementos':'药品与保健品|Medicines and supplements|Medikamente und Ergänzungen|Medicamentos e suplementos|Legemidler og kosttilskudd|医薬品とサプリ|Medicijnen en supplementen',
'Perfumería y cosméticos':'香水与化妆品|Perfumes and cosmetics|Parfüm und Kosmetik|Perfumaria e cosméticos|Parfyme og kosmetikk|香水と化粧品|Parfum en cosmetica',
'Además de productos para tu salud, encuentra servicios útiles para ti y tu familia. Consulta disponibilidad y cobertura por WhatsApp.':'除健康产品外，还为您和家人提供实用服务。请通过 WhatsApp 咨询。|Besides health products, useful services for you and your family. Ask on WhatsApp.|Neben Gesundheitsprodukten nützliche Services für Ihre Familie. Fragen Sie per WhatsApp.|Além de produtos de saúde, serviços úteis para a sua família. Consulte por WhatsApp.|Nyttige tjenester for deg og familien. Spør på WhatsApp.|健康商品に加え、ご家族に便利なサービスも。WhatsAppでご相談ください。|Naast gezondheidsproducten handige diensten voor uw gezin. Vraag via WhatsApp.',
'OPERACIONES Y PAGOS':'业务与支付|BANKING AND PAYMENTS|BANKING UND ZAHLUNGEN|OPERAÇÕES E PAGAMENTOS|BANK OG BETALING|取引と支払い|BANKZAKEN EN BETALEN',
'Agente BCP, Yape y Plin':'BCP代理点、Yape和Plin|BCP agent, Yape and Plin|BCP-Agent, Yape und Plin|Agente BCP, Yape e Plin|BCP-agent, Yape og Plin|BCP代理店・Yape・Plin|BCP-agent, Yape en Plin',
'Realiza tus operaciones y pagos en la botica.':'在药房办理业务和支付。|Do your banking and payments at the pharmacy.|Erledigen Sie Zahlungen in der Apotheke.|Faça os seus pagamentos na farmácia.|Betal på apoteket.|薬局でお支払いができます。|Regel uw betalingen in de apotheek.',
'PAGOS DE SERVICIOS':'缴费服务|BILL PAYMENTS|RECHNUNGEN BEZAHLEN|PAGAMENTO DE CONTAS|REGNINGER|公共料金|REKENINGEN',
'Agua, luz, internet y teléfono':'水、电、网络和电话|Water, power, internet and phone|Wasser, Strom, Internet, Telefon|Água, luz, internet e telefone|Vann, strøm, internett og telefon|水道・電気・ネット・電話|Water, stroom, internet en telefoon',
'Paga tus servicios básicos y consulta por recargas telefónicas.':'缴纳水电费，咨询手机充值。|Pay your utilities and ask about phone top-ups.|Nebenkosten zahlen und Guthaben aufladen.|Pague as contas e consulte carregamentos.|Betal regninger og spør om påfyll.|料金支払いと携帯チャージ。|Betaal rekeningen en vraag naar beltegoed.',
'A TU DOMICILIO':'送到您家|TO YOUR HOME|ZU IHNEN NACH HAUSE|AO SEU DOMICÍLIO|HJEM TIL DEG|ご自宅へ|BIJ U THUIS',
'Consulta por WhatsApp la cobertura y disponibilidad.':'请通过 WhatsApp 咨询配送范围。|Ask on WhatsApp about coverage.|Liefergebiet per WhatsApp erfragen.|Consulte a cobertura por WhatsApp.|Spør om leveringsområde på WhatsApp.|配達エリアはWhatsAppで。|Vraag via WhatsApp naar het bezorggebied.',
'Consultar delivery':'咨询配送|Ask about delivery|Lieferung anfragen|Consultar entrega|Spør om levering|配達を相談|Vraag over bezorging',
'CUIDAMOS TU SALUD':'关爱您的健康|WE CARE FOR YOUR HEALTH|WIR SORGEN FÜR SIE|CUIDAMOS DA SUA SAÚDE|VI PASSER PÅ HELSEN|健康をサポート|WIJ ZORGEN VOOR U',
'Atención y orientación farmacéutica para tus consultas.':'药师为您解答咨询。|Pharmacist guidance for your questions.|Pharmazeutische Beratung für Ihre Fragen.|Orientação farmacêutica para as suas dúvidas.|Farmasøytisk veiledning.|薬剤師がご相談に応じます。|Farmaceutisch advies bij uw vragen.',
'ATENCIÓN LAS 24 HORAS':'24小时服务|OPEN 24 HOURS|24 STUNDEN GEÖFFNET|ATENDIMENTO 24 HORAS|DØGNÅPENT|24時間対応|24 UUR OPEN',
'Comunícate con la botica al':'请致电药房：|Call the pharmacy:|Apotheke anrufen:|Ligue para a farmácia:|Ring apoteket:|薬局の電話：|Bel de apotheek:',
'Llamar ahora':'立即致电|Call now|Jetzt anrufen|Ligar agora|Ring nå|今すぐ電話|Nu bellen',
'Llamar:':'致电：|Call:|Anrufen:|Ligar:|Ring:|電話：|Bel:',
'Emergencias:':'急救：|Emergencies:|Notfälle:|Emergências:|Nød:|緊急：|Spoed:',
'Escribir por Telegram':'用 Telegram 联系|Message on Telegram|Per Telegram schreiben|Escrever no Telegram|Skriv på Telegram|Telegramで連絡|Bericht via Telegram',
'NOVEDADES':'最新消息|NEWS|NEUIGKEITEN|NOVIDADES|NYHETER|新着情報|NIEUWS',
'Escríbenos para consultar las ofertas vigentes.':'联系我们了解当前优惠。|Message us for current offers.|Fragen Sie nach aktuellen Angeboten.|Contacte-nos para ver as ofertas.|Send melding om dagens tilbud.|最新のお得情報はメッセージで。|Stuur een bericht voor aanbiedingen.',
'Consultar ofertas':'查看优惠|See offers|Angebote anfragen|Ver ofertas|Se tilbud|お得情報を聞く|Vraag aanbiedingen',
'PRODUCTOS DE LA BOTICA':'药房商品|OUR PRODUCTS|UNSERE PRODUKTE|OS NOSSOS PRODUTOS|VÅRE VARER|当店の商品|ONZE PRODUCTEN',
'Fachada de Biofarma':'Biofarma 店面|Biofarma storefront|Fassade von Biofarma|Fachada da Biofarma|Biofarmas fasade|Biofarmaの外観|Gevel van Biofarma',
'Productos de farmacia y cuidado personal':'药品与个人护理用品|Pharmacy and personal care products|Apotheke und Körperpflege|Farmácia e cuidado pessoal|Apotek- og pleieprodukter|薬品とケア用品|Apotheek en verzorging',
'Variedad en nuestros estantes':'货架上的丰富选择|Variety on our shelves|Vielfalt in unseren Regalen|Variedade nas prateleiras|Stort utvalg i hyllene|豊富な品揃え|Ruime keuze in onze schappen',
'SOMOS BIOFARMA':'我们是 BIOFARMA|WE ARE BIOFARMA|WIR SIND BIOFARMA|SOMOS A BIOFARMA|VI ER BIOFARMA|私たちはBIOFARMA|WIJ ZIJN BIOFARMA',
'Medicamentos y productos de farmacia. Consulta la disponibilidad de cada producto; algunos pueden requerir receta médica.':'药品与药房用品。请咨询各产品库存；部分需要处方。|Medicines and pharmacy products. Ask about availability; some need a prescription.|Medikamente und Apothekenprodukte. Fragen Sie nach Verfügbarkeit; manche sind rezeptpflichtig.|Medicamentos e produtos. Consulte a disponibilidade; alguns exigem receita.|Spør om tilgjengelighet; noen varer krever resept.|在庫はお問い合わせください。処方箋が必要な商品もあります。|Vraag naar de voorraad; sommige vereisen een recept.',
'Biofarma. Atención las 24 horas.':'Biofarma。24小时服务。|Biofarma. Open 24 hours.|Biofarma. 24 Stunden geöffnet.|Biofarma. Atendimento 24 horas.|Biofarma. Døgnåpent.|Biofarma。24時間対応。|Biofarma. 24 uur open.',
'Volver arriba':'回到顶部|Back to top|Nach oben|Voltar ao topo|Til toppen|トップへ|Naar boven',
'Ver mi pedido':'查看订单|View my order|Meine Bestellung|Ver o meu pedido|Se bestillingen|注文を見る|Mijn bestelling',
'Confirmar por WhatsApp':'通过 WhatsApp 确认|Confirm on WhatsApp|Per WhatsApp bestätigen|Confirmar por WhatsApp|Bekreft på WhatsApp|WhatsAppで確定|Bevestig via WhatsApp',
'Confirmar por Telegram':'通过 Telegram 确认|Confirm on Telegram|Per Telegram bestätigen|Confirmar por Telegram|Bekreft på Telegram|Telegramで確定|Bevestig via Telegram',
'Cerrar':'关闭|Close|Schließen|Fechar|Lukk|閉じる|Sluiten',
'Cómo llegar':'路线|Directions|Anfahrt|Como chegar|Veibeskrivelse|行き方|Route',
'Introduce un teléfono válido de entre 7 y 15 dígitos.':'请输入7至15位电话号码。|Enter a phone number of 7 to 15 digits.|Telefonnummer mit 7 bis 15 Ziffern eingeben.|Introduza um telefone de 7 a 15 dígitos.|Skriv et nummer med 7–15 sifre.|7～15桁の電話番号を入力してください。|Vul een nummer van 7 tot 15 cijfers in.',
'Pulsa enviar en el chat. Si sale vacío, pega el mensaje copiado.':'在聊天中点发送；如为空白，请粘贴已复制的信息。|Press send in the chat. If empty, paste the copied message.|Im Chat auf Senden tippen. Falls leer, Nachricht einfügen.|Envie no chat. Se estiver vazio, cole a mensagem.|Trykk send. Er feltet tomt, lim inn meldingen.|チャットで送信。空の場合は貼り付けてください。|Druk op verzenden. Is het leeg, plak het bericht.'
  });
  function clave(t) { return t.replace(/\s+/g, ''); }
  var mapa = {};
  Object.keys(T).forEach(function (k) { mapa[clave(k)] = T[k].split('|'); });
  var cambios = [], actual = -1;

  function nodoTexto(nodo) {
    if (actual < 0 || !nodo.parentElement || nodo.parentElement.closest('.bf-idiomas, script, style')) return;
    var original = nodo.nodeValue;
    var p = original.match(/^([^A-Za-zÁÉÍÓÚÑ¿]*)([\s\S]*?)((?:\s*[↗→↑]|\s*\d[\d ]{6,}\.?)?\s*)$/);
    var v = p && mapa[clave(p[2])];
    if (!v || v[actual] === p[2].trim()) return;
    nodo.nodeValue = p[1] + v[actual] + (p[3] || ' ');
    cambios.push(function () { nodo.nodeValue = original; });
  }
  function recorrer(raiz) {
    if (raiz.nodeType === 3) return nodoTexto(raiz);
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), lista = [], n;
    while ((n = w.nextNode())) lista.push(n);
    lista.forEach(nodoTexto);
    if (raiz.querySelectorAll) raiz.querySelectorAll('input, textarea').forEach(campo);
  }
  function campo(c) {
    var antes = c.placeholder, v = mapa[clave(antes)];
    if (actual < 0 || !v) return;
    c.placeholder = v[actual];
    cambios.push(function () { c.placeholder = antes; });
  }
  function aplicar(codigo) {
    actual = -1;
    cambios.reverse().forEach(function (deshacer) { deshacer(); });
    cambios = [];
    actual = idiomas.findIndex(function (x) { return x[0] === codigo; }) - 1;
    document.documentElement.lang = codigo;
    var raiz = document.documentElement.style;
    var clic = ['点击|这里', 'CLICK|HERE', 'HIER|KLICKEN', 'CLIQUE|AQUI', 'KLIKK|HER', 'ここを|クリック', 'KLIK|HIER'][actual];
    ['--bf-clic', '--bf-aqui'].forEach(function (nombre, j) {
      if (clic) raiz.setProperty(nombre, '"' + clic.split('|')[j] + '"'); else raiz.removeProperty(nombre);
    });
    if (actual < 0) return;
    document.querySelectorAll('h1, h2, .eyebrow').forEach(function (el) {
      var v = mapa[clave(el.getAttribute('aria-label') || el.textContent)];
      if (!v) return;
      var antes = Array.from(el.childNodes), etiqueta = el.getAttribute('aria-label');
      el.textContent = v[actual];
      if (etiqueta) el.setAttribute('aria-label', v[actual]);
      cambios.push(function () {
        el.replaceChildren.apply(el, antes);
        if (etiqueta) el.setAttribute('aria-label', etiqueta);
      });
    });
    recorrer(document.body);
  }
  // Traduce tambien lo que aparece despues (carrito, avisos)
  new MutationObserver(function (cambiosDom) {
    cambiosDom.forEach(function (c) { c.addedNodes.forEach(recorrer); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  window.addEventListener('load', function () {
    var caja = document.createElement('div');
    caja.className = 'bf-idiomas';
    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'bf-idioma-boton';
    boton.setAttribute('aria-label', 'Cambiar idioma');
    var lista = document.createElement('div');
    lista.hidden = true;
    function elegir(x) {
      boton.textContent = '🌐 ' + x[1];
      lista.hidden = true;
      aplicar(x[0]);
      try { localStorage.setItem('bf-idioma', x[0]); } catch (e) {}
    }
    idiomas.forEach(function (x) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = x[1] + ' ' + x[2];
      b.onclick = function () { elegir(x); };
      lista.append(b);
    });
    boton.onclick = function () { lista.hidden = !lista.hidden; };
    caja.append(boton, lista);
    document.body.append(caja);
    var guardado = 'es';
    try { guardado = localStorage.getItem('bf-idioma') || 'es'; } catch (e) {}
    elegir(idiomas.find(function (x) { return x[0] === guardado; }) || idiomas[0]);
  });
})();

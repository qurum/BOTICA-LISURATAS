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
  function clave(t) { return t.replace(/\s+/g, ''); }
  var mapa = {};
  Object.keys(T).forEach(function (k) { mapa[clave(k)] = T[k].split('|'); });
  var cambios = [];

  function aplicar(codigo) {
    cambios.reverse().forEach(function (deshacer) { deshacer(); });
    cambios = [];
    var i = idiomas.findIndex(function (x) { return x[0] === codigo; }) - 1;
    document.documentElement.lang = codigo;
    if (i < 0) return;
    document.querySelectorAll('h1, .eyebrow, .section-heading h2, .catalog-top h2').forEach(function (el) {
      var v = mapa[clave(el.getAttribute('aria-label') || el.textContent)];
      if (!v) return;
      var antes = Array.from(el.childNodes), etiqueta = el.getAttribute('aria-label');
      el.textContent = v[i];
      if (etiqueta) el.setAttribute('aria-label', v[i]);
      cambios.push(function () {
        el.replaceChildren.apply(el, antes);
        if (etiqueta) el.setAttribute('aria-label', etiqueta);
      });
    });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      (function (nodo) {
        var original = nodo.nodeValue, v = mapa[clave(original)];
        if (!v || nodo.parentElement.closest('.bf-idiomas, h1, script, style')) return;
        nodo.nodeValue = ' ' + v[i] + ' ';
        cambios.push(function () { nodo.nodeValue = original; });
      })(n);
    }
    var campo = document.querySelector('#catalog-search');
    if (campo) {
      var antes = campo.placeholder;
      campo.placeholder = mapa[clave('¿Qué estás buscando?')][i];
      cambios.push(function () { campo.placeholder = antes; });
    }
  }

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

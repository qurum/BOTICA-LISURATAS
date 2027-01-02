(function () {
  var idiomas = [['es','🇵🇪','Español'],['zh','🇨🇳','中文'],['en','🇬🇧','English'],['de','🇩🇪','Deutsch'],
    ['pt','🇵🇹','Português'],['no','🇳🇴','Norsk'],['ja','🇯🇵','日本語'],['nl','🇳🇱','Nederlands'],['ru','🇷🇺','Русский'],['ko','🇰🇷','한국어'],['pl','🇵🇱','Polski'],['sv','🇸🇪','Svenska'],['da','🇩🇰','Dansk'],['is','🇮🇸','Íslenska']];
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
  `Mapas del mundo|世界地图|World maps|Weltkarten|Mapas do mundo|Verdenskart|世界の地図|Wereldkaarten|Карты мира
Selecciona una región o categoría.|请选择地区或类别。|Choose a region or category.|Region oder Kategorie wählen.|Escolha uma região ou categoria.|Velg region eller kategori.|地域かカテゴリーを選択。|Kies een regio of categorie.|Выберите регион или категорию.
Volver al directorio|返回目录|Back to list|Zurück zur Liste|Voltar à lista|Tilbake|一覧に戻る|Terug naar lijst|Назад к списку
Frente a la Municipalidad de Mollepata.|莫耶帕塔市政府对面。|Opposite Mollepata Town Hall.|Gegenüber dem Rathaus Mollepata.|Em frente à Câmara de Mollepata.|Vis-à-vis rådhuset i Mollepata.|モジェパタ市役所の向かい。|Tegenover het gemeentehuis.|Напротив мэрии Мольепаты.
América|美洲|Americas|Amerika|Américas|Amerika|南北アメリカ|Amerika|Америка
Norte, Centro y Sudamérica|北美、中美和南美|North, Central and South|Nord-, Mittel- und Südamerika|Norte, Centro e Sul|Nord-, Mellom- og Sør|北米・中米・南米|Noord, Midden en Zuid|Северная, Центральная и Южная
Rusia|俄罗斯|Russia|Russland|Rússia|Russland|ロシア|Rusland|Россия
Servicios cartográficos rusos|俄罗斯地图服务|Russian map services|Russische Kartendienste|Serviços russos|Russiske karttjenester|ロシアの地図|Russische kaartdiensten|Российские картографические сервисы
China|中国|China|China|China|Kina|中国|China|Китай
Plataformas cartográficas chinas|中国地图平台|Chinese map platforms|Chinesische Kartendienste|Plataformas chinesas|Kinesiske karttjenester|中国の地図|Chinese kaartdiensten|Китайские картографические сервисы
Europa|欧洲|Europe|Europa|Europa|Europa|ヨーロッパ|Europa|Европа
Alternativas europeas|欧洲替代方案|European options|Europäische Alternativen|Alternativas europeias|Europeiske valg|欧州の選択肢|Europese opties|Европейские альтернативы
Internacionales|国际|International|International|Internacionais|Internasjonale|国際|Internationaal|Международные
Servicios con alcance mundial|全球服务|Worldwide services|Weltweite Dienste|Serviços mundiais|Globale tjenester|世界対応|Wereldwijde diensten|Всемирные сервисы
Código abierto|开源|Open source|Open Source|Código aberto|Åpen kildekode|オープンソース|Open source|Открытый код
Alternativas comunitarias|社区方案|Community options|Community-Alternativen|Opções comunitárias|Fellesskapsvalg|コミュニティ版|Community-opties|Общественные проекты
Privacidad|隐私|Privacy|Datenschutz|Privacidade|Personvern|プライバシー|Privacy|Конфиденциальность
Opciones con menor dependencia de grandes plataformas|减少依赖大型平台|Less reliance on big platforms|Weniger Abhängigkeit von Konzernen|Menos dependência de grandes plataformas|Mindre avhengig av store plattformer|大手への依存が少ない|Minder afhankelijk van grote platforms|Меньше зависимости от крупных платформ
Navegación internacional|国际导航|Global navigation|Weltweite Navigation|Navegação internacional|Global navigasjon|国際ナビ|Wereldwijde navigatie|Международная навигация
iPhone y iPad|iPhone和iPad|iPhone and iPad|iPhone und iPad|iPhone e iPad|iPhone og iPad|iPhoneとiPad|iPhone en iPad|iPhone и iPad
Tráfico y navegación|路况与导航|Traffic and navigation|Verkehr und Navigation|Trânsito e navegação|Trafikk og navigasjon|渋滞とナビ|Verkeer en navigatie|Пробки и навигация
Cartografía internacional|国际地图|International maps|Internationale Karten|Cartografia internacional|Internasjonale kart|国際地図|Internationale kaarten|Международные карты
Mapa y navegación|地图与导航|Map and navigation|Karte und Navigation|Mapa e navegação|Kart og navigasjon|地図とナビ|Kaart en navigatie|Карта и навигация
Mapas y navegación|地图与导航|Maps and navigation|Karten und Navigation|Mapas e navegação|Kart og navigasjon|地図とナビ|Kaarten en navigatie|Карты и навигация
Mapas urbanos y directorios|城市地图与黄页|City maps and directories|Stadtpläne und Verzeichnisse|Mapas urbanos e guias|Bykart og kataloger|街の地図と案内|Stadskaarten en gidsen|Городские карты и справочник
Gaode Maps · Coordenadas WGS84|高德地图 · WGS84|Gaode Maps · WGS84|Gaode Maps · WGS84|Gaode Maps · WGS84|Gaode Maps · WGS84|高徳地図 · WGS84|Gaode Maps · WGS84|Gaode Maps · WGS84
Búsqueda por dirección|按地址搜索|Search by address|Suche nach Adresse|Pesquisa por endereço|Adressesøk|住所検索|Zoeken op adres|Поиск по адресу
Mapas y rutas|地图与路线|Maps and routes|Karten und Routen|Mapas e rotas|Kart og ruter|地図とルート|Kaarten en routes|Карты и маршруты
Mapa colaborativo mundial|全球协作地图|Collaborative world map|Gemeinschafts-Weltkarte|Mapa colaborativo|Dugnadsbasert verdenskart|共同編集の世界地図|Gezamenlijke wereldkaart|Народная карта мира
Mapas del dispositivo|设备地图|Device maps|Karten-App des Geräts|Mapas do aparelho|Enhetens kart|端末の地図|Kaarten van toestel|Карты устройства
Aplicación compatible instalada|已安装的兼容应用|Installed compatible app|Installierte App|Aplicação instalada|Installert app|対応アプリ|Geïnstalleerde app|Установленное приложение
Proyecto cartográfico abierto|开放地图项目|Open map project|Offenes Kartenprojekt|Projeto aberto|Åpent kartprosjekt|オープン地図|Open kaartproject|Открытый картографический проект
Mapa BIOFARMA · Enlace oficial|BIOFARMA地图 · 官方链接|BIOFARMA map · Official link|BIOFARMA-Karte · Offizieller Link|Mapa BIOFARMA · Ligação oficial|BIOFARMA-kart · Offisiell lenke|BIOFARMA地図 · 公式|BIOFARMA-kaart · Officiële link|Карта BIOFARMA · Официальная ссылка
Navegación basada en OpenStreetMap|基于OpenStreetMap的导航|OpenStreetMap-based navigation|Navigation mit OpenStreetMap|Navegação com OpenStreetMap|Navigasjon med OpenStreetMap|OpenStreetMapベースのナビ|Navigatie met OpenStreetMap|Навигация на OpenStreetMap
Abrir mediante mapas compatibles|用兼容地图打开|Open with a compatible map app|Mit kompatibler App öffnen|Abrir com app compatível|Åpne med kompatibel kartapp|対応地図アプリで開く|Openen met geschikte app|Открыть в совместимых картах
Control de mapas y datos locales|本地地图与数据|Local maps and data|Lokale Karten und Daten|Mapas e dados locais|Lokale kart og data|端末内の地図データ|Lokale kaarten en data|Локальные карты и данные
Consulta cartográfica abierta|开放地图查询|Open map lookup|Offene Kartensuche|Consulta aberta|Åpent kartoppslag|オープン地図検索|Open kaart raadplegen|Открытые карты
Confirma tu pedido|确认订单|Confirm your order|Bestellung bestätigen|Confirme o pedido|Bekreft bestillingen|注文の確認|Bevestig uw bestelling|Подтвердите заказ
Quitar uno|减一|Remove one|Eins entfernen|Retirar um|Fjern en|1つ減らす|Eén minder|Убрать один
Agregar uno|加一|Add one|Eins mehr|Adicionar um|Legg til en|1つ増やす|Eén meer|Добавить один
Tu nombre completo|您的全名|Your full name|Ihr vollständiger Name|O seu nome completo|Fullt navn|お名前（フルネーム）|Uw volledige naam|Ваше полное имя
Dirección o referencia|地址或参照物|Address or landmark|Adresse oder Orientierung|Morada ou referência|Adresse eller kjennemerke|住所または目印|Adres of herkenningspunt|Адрес или ориентир
Teléfono de contacto para llamadas|联系电话|Contact phone|Telefonnummer|Telefone de contacto|Telefonnummer|連絡先電話番号|Telefoonnummer|Контактный телефон
Agrega al menos un producto.|请至少添加一件商品。|Add at least one product.|Mindestens ein Produkt hinzufügen.|Adicione pelo menos um produto.|Legg til minst én vare.|商品を1つ以上追加してください。|Voeg minstens één product toe.|Добавьте хотя бы один товар.
Completa tu nombre, dirección y teléfono de contacto.|请填写姓名、地址和电话。|Enter your name, address and phone.|Name, Adresse und Telefon ausfüllen.|Preencha nome, morada e telefone.|Fyll ut navn, adresse og telefon.|名前・住所・電話を入力してください。|Vul naam, adres en telefoon in.|Укажите имя, адрес и телефон.
AGREGAR AL PEDIDO|加入订单|ADD TO ORDER|ZUR BESTELLUNG|ADICIONAR AO PEDIDO|LEGG I BESTILLING|注文に追加|TOEVOEGEN|В ЗАКАЗ`.split('\n').forEach(function (l) { var p = l.split('|'); mapa[clave(p[0])] = p.slice(1); });
  `Inicio=Главная
Servicios=Услуги
Categorías=Категории
La botica=Аптека
Atención las 24 horas=Круглосуточно
TU BOTICA DE CONFIANZA=ВАША НАДЁЖНАЯ АПТЕКА
Tu salud, nuestra prioridad.=Ваше здоровье — наш приоритет.
Tu salud, nuestra prioridad=Ваше здоровье — наш приоритет
Explorar categorías=Смотреть категории
SERVICIOS DE LA BOTICA=УСЛУГИ АПТЕКИ
Estamos para ayudarte=Мы готовы помочь
Delivery=Доставка
Emergencias=Экстренная помощь
Atención farmacéutica=Консультация фармацевта
Ofertas del mes=Акции месяца
PRODUCTOS DE BOTICA=АПТЕЧНЫЕ ТОВАРЫ
Explora nuestras categorías=Наши категории
MEDICAMENTOS Y CUIDADO PERSONAL=ЛЕКАРСТВА И УХОД
Productos para ti=Товары для вас
Buscar=Найти
Todos=Все
Medicamentos=Лекарства
Perfumería=Парфюмерия
Cosméticos=Косметика
Cuidado personal=Личная гигиена
Suplementos=Добавки
Accesorios=Аксессуары
Bebidas energizantes=Энергетики
Cuidado bucal=Уход за полостью рта
Agregar al pedido=В заказ
Requiere receta médica=По рецепту
Nuestra botica=Наша аптека
Encuéntranos frente a la Municipalidad de Mollepata=Мы напротив мэрии Мольепаты
¿Qué estás buscando?=Что вы ищете?
Mi carrito=Корзина
Medicamentos y productos de farmacia para tu día a día. Consulta por WhatsApp la disponibilidad y presentación.=Лекарства и аптечные товары на каждый день. Наличие уточняйте в WhatsApp.
Medicamentos y productos de farmacia=Лекарства и аптечные товары
BIOFARMA · 24 HORAS=BIOFARMA · 24 ЧАСА
Atención 24 horas=Работаем круглосуточно
Estamos para atenderte=Мы рады помочь
Variedad para tu salud=Всё для здоровья
Medicamentos y suplementos=Лекарства и добавки
Perfumería y cosméticos=Парфюмерия и косметика
Además de productos para tu salud, encuentra servicios útiles para ti y tu familia. Consulta disponibilidad y cobertura por WhatsApp.=Кроме товаров для здоровья есть полезные услуги для семьи. Уточняйте в WhatsApp.
OPERACIONES Y PAGOS=ОПЕРАЦИИ И ПЛАТЕЖИ
Agente BCP, Yape y Plin=Агент BCP, Yape и Plin
Realiza tus operaciones y pagos en la botica.=Операции и платежи в аптеке.
PAGOS DE SERVICIOS=ОПЛАТА УСЛУГ
Agua, luz, internet y teléfono=Вода, свет, интернет и телефон
Paga tus servicios básicos y consulta por recargas telefónicas.=Оплата коммунальных услуг и пополнение телефона.
A TU DOMICILIO=НА ДОМ
Consulta por WhatsApp la cobertura y disponibilidad.=Зону доставки уточняйте в WhatsApp.
Consultar delivery=Узнать о доставке
CUIDAMOS TU SALUD=ЗАБОТИМСЯ О ЗДОРОВЬЕ
Atención y orientación farmacéutica para tus consultas.=Консультации фармацевта по вашим вопросам.
ATENCIÓN LAS 24 HORAS=КРУГЛОСУТОЧНО
Comunícate con la botica al=Телефон аптеки:
Llamar ahora=Позвонить
Llamar:=Телефон:
Emergencias:=Экстренно:
Escribir por Telegram=Написать в Telegram
NOVEDADES=НОВИНКИ
Escríbenos para consultar las ofertas vigentes.=Напишите нам, чтобы узнать акции.
Consultar ofertas=Узнать акции
PRODUCTOS DE LA BOTICA=НАШИ ТОВАРЫ
Fachada de Biofarma=Фасад Biofarma
Productos de farmacia y cuidado personal=Аптечные товары и уход
Variedad en nuestros estantes=Широкий выбор
SOMOS BIOFARMA=МЫ — BIOFARMA
Medicamentos y productos de farmacia. Consulta la disponibilidad de cada producto; algunos pueden requerir receta médica.=Лекарства и аптечные товары. Наличие уточняйте; некоторые отпускаются по рецепту.
Biofarma. Atención las 24 horas.=Biofarma. Круглосуточно.
Volver arriba=Наверх
Ver mi pedido=Мой заказ
Confirmar por WhatsApp=Подтвердить в WhatsApp
Confirmar por Telegram=Подтвердить в Telegram
Cerrar=Закрыть
Cómo llegar=Как добраться
Introduce un teléfono válido de entre 7 y 15 dígitos.=Введите номер из 7–15 цифр.
Pulsa enviar en el chat. Si sale vacío, pega el mensaje copiado.=Нажмите «Отправить». Если пусто, вставьте скопированный текст.`.split('\n').forEach(function (l) { var p = l.split('='), v = mapa[clave(p[0])]; if (v) v[7] = p[1]; });
  // ko|pl|sv|da|is (lo no traducido sale en ingles)
  Object.keys(mapa).forEach(function (k) { for (var j = 8; j < 13; j++) mapa[k][j] = mapa[k][1]; });
  `Inicio|홈|Start|Hem|Hjem|Heim
Servicios|서비스|Usługi|Tjänster|Tjenester|Þjónusta
Categorías|카테고리|Kategorie|Kategorier|Kategorier|Flokkar
La botica|약국|Apteka|Apoteket|Apoteket|Apótekið
Atención las 24 horas|24시간 운영|Czynne całą dobę|Öppet dygnet runt|Døgnåbent|Opið allan sólarhringinn
Tu salud, nuestra prioridad.|당신의 건강이 우선입니다.|Twoje zdrowie to nasz priorytet.|Din hälsa, vår prioritet.|Dit helbred, vores prioritet.|Heilsan þín er í forgangi.
Tu salud, nuestra prioridad|당신의 건강이 우선|Twoje zdrowie najważniejsze|Din hälsa först|Dit helbred først|Heilsan fyrst
TU BOTICA DE CONFIANZA|믿을 수 있는 약국|TWOJA ZAUFANA APTEKA|DITT PÅLITLIGA APOTEK|DIT TRYGGE APOTEK|APÓTEKIÐ SEM ÞÚ TREYSTIR
Explorar categorías|카테고리 보기|Zobacz kategorie|Se kategorier|Se kategorier|Skoða flokka
SERVICIOS DE LA BOTICA|약국 서비스|USŁUGI APTEKI|APOTEKETS TJÄNSTER|APOTEKETS TJENESTER|ÞJÓNUSTA APÓTEKSINS
Estamos para ayudarte|도와드리겠습니다|Chętnie pomożemy|Vi hjälper dig|Vi hjælper dig|Við aðstoðum þig
Delivery|배달|Dostawa|Hemleverans|Levering|Heimsending
Emergencias|응급|Nagłe przypadki|Akut hjälp|Akut hjælp|Neyðartilvik
Ofertas del mes|이달의 할인|Oferty miesiąca|Månadens erbjudanden|Månedens tilbud|Tilboð mánaðarins
NOVEDADES|새 소식|NOWOŚCI|NYHETER|NYHEDER|NÝTT
Consultar ofertas|할인 문의|Zapytaj o oferty|Fråga om erbjudanden|Spørg om tilbud|Spyrja um tilboð
Consultar delivery|배달 문의|Zapytaj o dostawę|Fråga om leverans|Spørg om levering|Spyrja um heimsendingu
Explora nuestras categorías|카테고리 둘러보기|Nasze kategorie|Våra kategorier|Vores kategorier|Flokkarnir okkar
MEDICAMENTOS Y CUIDADO PERSONAL|의약품 및 개인 관리|LEKI I HIGIENA|LÄKEMEDEL OCH HUDVÅRD|MEDICIN OG PLEJE|LYF OG UMHIRÐA
Productos para ti|추천 상품|Produkty dla ciebie|Produkter för dig|Varer til dig|Vörur fyrir þig
Buscar|검색|Szukaj|Sök|Søg|Leita
¿Qué estás buscando?|무엇을 찾으세요?|Czego szukasz?|Vad söker du?|Hvad leder du efter?|Að hverju leitar þú?
Todos|전체|Wszystkie|Alla|Alle|Allt
Medicamentos|의약품|Leki|Läkemedel|Medicin|Lyf
Perfumería|향수|Perfumeria|Parfym|Parfume|Ilmvötn
Cosméticos|화장품|Kosmetyki|Kosmetik|Kosmetik|Snyrtivörur
Cuidado personal|개인 관리|Higiena osobista|Personvård|Personlig pleje|Líkamsumhirða
Suplementos|영양제|Suplementy|Kosttillskott|Kosttilskud|Fæðubótarefni
Accesorios|액세서리|Akcesoria|Tillbehör|Tilbehør|Fylgihlutir
Bebidas energizantes|에너지 음료|Napoje energetyczne|Energidrycker|Energidrikke|Orkudrykkir
Cuidado bucal|구강 관리|Higiena jamy ustnej|Munvård|Mundpleje|Munnhirða
Agregar al pedido|주문 담기|Do zamówienia|Lägg till|Læg i ordren|Bæta í pöntun
AGREGAR AL PEDIDO|주문 담기|DO ZAMÓWIENIA|LÄGG TILL|LÆG I ORDREN|BÆTA Í PÖNTUN
Requiere receta médica|처방전 필요|Na receptę|Receptbelagd|Receptpligtig|Lyfseðilsskylt
Encuéntranos frente a la Municipalidad de Mollepata|모예파타 시청 맞은편|Naprzeciw urzędu w Mollepata|Mittemot stadshuset i Mollepata|Over for rådhuset i Mollepata|Á móti ráðhúsinu í Mollepata
Confirma tu pedido|주문 확인|Potwierdź zamówienie|Bekräfta beställningen|Bekræft ordren|Staðfestu pöntunina
Ver mi pedido|내 주문 보기|Moje zamówienie|Min beställning|Min ordre|Pöntunin mín
Quitar uno|하나 빼기|Usuń jeden|Ta bort en|Fjern en|Fjarlægja eitt
Agregar uno|하나 추가|Dodaj jeden|Lägg till en|Tilføj en|Bæta við einu
Tu nombre completo|성명|Imię i nazwisko|Fullständigt namn|Fulde navn|Fullt nafn
Dirección o referencia|주소 또는 위치 설명|Adres lub punkt orientacyjny|Adress eller riktmärke|Adresse eller kendetegn|Heimilisfang eða kennileiti
Teléfono de contacto para llamadas|연락처 전화번호|Telefon kontaktowy|Telefonnummer|Telefonnummer|Símanúmer
Confirmar por WhatsApp|WhatsApp로 확인|Potwierdź przez WhatsApp|Bekräfta via WhatsApp|Bekræft via WhatsApp|Staðfesta á WhatsApp
Confirmar por Telegram|Telegram으로 확인|Potwierdź przez Telegram|Bekräfta via Telegram|Bekræft via Telegram|Staðfesta á Telegram
Cerrar|닫기|Zamknij|Stäng|Luk|Loka
Cómo llegar|길찾기|Jak dojechać|Vägbeskrivning|Find vej|Leiðarlýsing
Mapas del mundo|세계 지도|Mapy świata|Världskartor|Verdenskort|Heimskort
Selecciona una región o categoría.|지역 또는 카테고리를 선택하세요.|Wybierz region lub kategorię.|Välj region eller kategori.|Vælg region eller kategori.|Veldu svæði eða flokk.
Volver al directorio|목록으로|Wróć do listy|Tillbaka|Tilbage|Til baka`.split('\n').forEach(function (l) { var p = l.split('|'), v = mapa[clave(p[0])]; if (v) p.slice(1).forEach(function (t, j) { v[8 + j] = t; }); });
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
    var clic = ['点击|这里', 'CLICK|HERE', 'HIER|KLICKEN', 'CLIQUE|AQUI', 'KLIKK|HER', 'ここを|クリック', 'KLIK|HIER', 'НАЖМИТЕ|СЮДА', '여기를|클릭', 'KLIKNIJ|TUTAJ', 'KLICKA|HÄR', 'KLIK|HER', 'SMELLTU|HÉR'][actual];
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

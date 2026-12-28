(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var translations = {
    pt: {
      "nav-stay":"A pousada","nav-rooms":"Acomodações","nav-experiences":"Experiências","nav-beach":"Praia do Silveira","nav-book":"Reservar","language-label":"Idioma",
      "hero-kicker":"PRAIA DO SILVEIRA · GAROPABA, SC","hero-title":"Entre o mar<br>e o seu tempo.","hero-copy":"Um refúgio de natureza, privacidade e horizonte aberto para viver Garopaba com calma.","hero-link":"Conheça a Morada","hero-note":"Um lugar para respirar mais fundo",
      "booking-kicker":"SUA ESTADIA COMEÇA AQUI","booking-title":"Encontre suas datas","checkin":"Check-in","checkout":"Check-out","guests":"Hóspedes","search":"Consultar disponibilidade","booking-close":"Fechar busca de datas","booking-note":"A busca e a reserva continuam no HSystem.",
      "intro-kicker":"A MORADA","intro-title":"A natureza muda o ritmo.<br><em>O mar abre espaço.</em>","intro-copy":"No alto da Praia do Silveira, a Morada Prainha reúne o verde da Mata Atlântica, o horizonte do oceano e o conforto de uma hospedagem feita para desacelerar. Um lugar íntimo para acordar com luz natural, respirar fundo e deixar o dia acontecer.","discover-rooms":"Encontre seu espaço",
      "amenity-pool":"Piscina com vista para o mar","amenity-stays":"Cabanas e studios privativos","amenity-breakfast":"Café da manhã","amenity-nature":"Natureza por todos os lados",
      "pool-kicker":"UM HORIZONTE PARTICULAR","pool-title":"A piscina encontra<br>o azul do oceano.","pool-copy":"Um mergulho sem pressa, a luz mudando sobre a água e a Praia do Silveira ao alcance do olhar. Na Morada, a paisagem faz parte da hospedagem.","pool-cta":"Imagine sua próxima manhã","pool-caption":"O primeiro sol do dia sobre o mar.",
      "stays-kicker":"ACOMODAÇÕES","stays-title":"Um jeito de ficar<br><em>que combina com você.</em>","stays-copy":"Cabanas espaçosas para compartilhar os dias em família e studios acolhedores para uma pausa a dois. Cada unidade tem seu próprio ritmo, cercada de verde e com o mar por perto.","type-cabana-one":"CABANA · 1 DORMITÓRIO","type-cabana-two":"CABANA · 2 DORMITÓRIOS","type-studio":"STUDIO · PARA CASAL","card-cabana":"Espaço e privacidade para a família","card-studio":"Aconchego para uma pausa a dois","card-link":"Ver acomodação","stay-prev":"Acomodações anteriores","stay-next":"Mais acomodações","stay-page":"Página",
      "breakfast-kicker":"A MANHÃ NA MORADA","breakfast-title":"Acordar também<br>pode ser um ritual.","breakfast-copy":"Pães fresquinhos, frutas, sabores da região e tempo para aproveitar a primeira refeição do dia. Um começo tranquilo, com a paisagem da Silveira sempre por perto.",
      "moments-kicker":"PEQUENOS GRANDES MOMENTOS","moments-title":"Ficar também<br><em>é uma experiência.</em>","moments-copy":"Entre um mergulho e outro, descubra os espaços que convidam a alongar a estadia: uma massagem com vista para o mar, uma pausa no jardim, um café sem hora para acabar.","moment-garden":"Verde que envolve","moment-nature":"A vida da mata por perto","moment-quote":"Há lugares que nos lembram de respirar com o corpo inteiro.","moment-massage":"Pausa com vista para o mar",
      "silveira-kicker":"PRAIA DO SILVEIRA · GAROPABA","silveira-title":"Onde a mata<br>encontra o mar.","silveira-copy":"A Silveira tem um jeito próprio de convidar à pausa: oceano aberto, morros cobertos de verde e uma natureza que permanece presente em cada horizonte. É aqui que a Morada Prainha encontrou seu lugar.","silveira-cta":"Escolha sua acomodação",
      "silveira-gallery-kicker":"PAISAGENS DA SILVEIRA","silveira-gallery-title":"A praia em muitos<br><em>tons de horizonte.</em>","silveira-gallery-copy":"Da enseada vista do alto ao caminho entre a vegetação e a areia, cada ângulo revela um ritmo da Silveira.","silveira-gallery-caption-1":"A enseada vista do alto, entre mar e costão","silveira-gallery-caption-2":"A Praia do Silveira se abre entre mar e morros","silveira-gallery-caption-3":"Mar, morro e areia sob a luz do dia","silveira-gallery-caption-4":"O acesso de madeira atravessa a vegetação nativa.","silveira-gallery-alt-1":"Vista aérea da enseada da Praia do Silveira, com costão rochoso, mar azul e faixa de areia.","silveira-gallery-alt-2":"Panorama da Praia do Silveira com ondas, longa faixa de areia e morros verdes ao fundo.","silveira-gallery-alt-3":"Vista da praia ao entardecer, com areia dourada, mar calmo e morro coberto de mata.","silveira-gallery-alt-4":"Passarela de madeira atravessando a vegetação nativa em direção à Praia do Silveira.","gallery-open-label":"Ampliar foto","gallery-close-label":"Fechar foto ampliada","gallery-dialog-label":"Galeria de fotos da Morada",
      "gallery-kicker":"UM POUCO DAQUI","gallery-title":"O lugar, em detalhes.","gallery-cta":"Venha viver a Morada","closing-kicker":"SEU TEMPO, SEU REFÚGIO","closing-title":"A próxima pausa<br>pode começar aqui.","closing-cta":"Consultar datas",
      "footer-line":"Entre a natureza da Silveira e a imensidão do mar.","footer-contact":"FALE COM A MORADA","footer-book-kicker":"VIVA A SUA PRÓXIMA PAUSA","footer-book":"Consultar disponibilidade","footer-location":"Praia do Silveira · Garopaba · Brasil",
      "unit-cabana":"CABANA · VISTA PARA O MAR","unit-studio":"STUDIO · VISTA PARCIAL PARA O MAR","unit-cabana-desc":"Uma cabana ampla para viver dias tranquilos em família. São dois dormitórios, cama king, cozinha completa, churrasqueira, ar-condicionado e varanda com vista para o mar.","unit-cabana-desc-one":"Uma cabana acolhedora para dias tranquilos, com um dormitório, cama king, cozinha completa, churrasqueira, ar-condicionado e varanda com vista para o mar.","unit-studio-desc":"Um studio acolhedor para uma pausa a dois, com cama king, cozinha completa, ar-condicionado e varanda privativa cercada de verde, com vista parcial para o mar.","unit-amenity-1":"Cama king","unit-amenity-2":"Cozinha completa","unit-amenity-3":"Ar-condicionado","unit-amenity-4":"Wi-Fi","unit-cabana-amenity":"2 dormitórios · varanda com vista para o mar","unit-cabana-amenity-one":"1 dormitório · varanda com vista para o mar","unit-studio-amenity":"Studio · varanda com vista parcial para o mar","unit-gallery-label":"UM OLHAR POR DENTRO","unit-book-title":"Seu refúgio na Silveira está mais perto.","unit-book-copy":"Escolha as datas e consulte a disponibilidade no motor HSystem.","unit-book-cta":"Consultar disponibilidade","unit-back":"Voltar","unit-photo-alt":"Interior e detalhes da acomodação Morada Prainha",
      "adult-singular":"adulto","adult-plural":"adultos","children-none":"Sem crianças","child-singular":"criança","child-plural":"crianças","adults":"Adultos","children":"Crianças","child-ages-label":"Definir idades","child-age-label":"Criança","menu-open":"Abrir menu","menu-close":"Fechar menu","required-dates":"Selecione as datas de chegada e saída."
    },
    en: {
      "nav-stay":"The inn","nav-rooms":"Accommodations","nav-experiences":"Experiences","nav-beach":"Praia do Silveira","nav-book":"Book","language-label":"Language",
      "hero-kicker":"PRAIA DO SILVEIRA · GAROPABA, SC","hero-title":"Between the sea<br>and your own time.","hero-copy":"A nature-filled retreat with privacy and an open horizon, made for taking your time in Garopaba.","hero-link":"Discover Morada","hero-note":"A place to breathe a little deeper",
      "booking-kicker":"YOUR STAY STARTS HERE","booking-title":"Find your dates","checkin":"Check-in","checkout":"Check-out","guests":"Guests","search":"Check availability","booking-close":"Close date search","booking-note":"Search and booking continue on HSystem.",
      "intro-kicker":"MORADA","intro-title":"Nature changes the pace.<br><em>The sea opens space.</em>","intro-copy":"Above Praia do Silveira, Morada Prainha brings together Atlantic Forest greens, the ocean horizon and the comfort of a stay designed for slowing down. A private place to wake with natural light, breathe deeply and let the day unfold.","discover-rooms":"Find your place",
      "amenity-pool":"Pool with ocean views","amenity-stays":"Private cabins and studios","amenity-breakfast":"Breakfast","amenity-nature":"Nature all around",
      "pool-kicker":"YOUR OWN HORIZON","pool-title":"The pool meets<br>the ocean blue.","pool-copy":"An unhurried swim, shifting light on the water and Praia do Silveira within sight. At Morada, the landscape is part of the stay.","pool-cta":"Picture your next morning","pool-caption":"The first sunlight over the sea.",
      "stays-kicker":"ACCOMMODATIONS","stays-title":"A place to stay<br><em>that feels like you.</em>","stays-copy":"Roomy cabins for sharing days with family and welcoming studios for a couples’ escape. Each space has its own rhythm, surrounded by green with the ocean close by.","type-cabana-one":"CABIN · 1 BEDROOM","type-cabana-two":"CABIN · 2 BEDROOMS","type-studio":"STUDIO · FOR TWO","card-cabana":"Room and privacy for the family","card-studio":"A cozy couples’ escape","card-link":"View accommodation","stay-prev":"Previous accommodations","stay-next":"More accommodations","stay-page":"Page",
      "breakfast-kicker":"MORNINGS AT MORADA","breakfast-title":"Waking up can<br>be a ritual too.","breakfast-copy":"Fresh bread, fruit, local flavors and time to enjoy the first meal of the day. A gentle start, with Silveira’s landscape always close by.",
      "moments-kicker":"LITTLE MOMENTS, BIG FEELINGS","moments-title":"Staying here<br><em>is an experience.</em>","moments-copy":"Between swims, discover the spaces that invite you to stay a little longer: a massage with an ocean view, a pause in the garden, coffee with nowhere else to be.","moment-garden":"Wrapped in green","moment-nature":"Forest life nearby","moment-quote":"Some places remind us to breathe with our whole body.","moment-massage":"A pause with an ocean view",
      "silveira-kicker":"PRAIA DO SILVEIRA · GAROPABA","silveira-title":"Where the forest<br>meets the sea.","silveira-copy":"Silveira has its own way of inviting you to pause: open ocean, green-covered hills and nature present at every turn. This is where Morada Prainha found its place.","silveira-cta":"Choose your accommodation",
      "silveira-gallery-kicker":"SILVEIRA COASTLINES","silveira-gallery-title":"The beach in many<br><em>shades of horizon.</em>","silveira-gallery-copy":"From the cove seen above to the path between native vegetation and sand, each view reveals a different rhythm of Silveira.","silveira-gallery-caption-1":"The cove seen from above, between sea and rocky shore","silveira-gallery-caption-2":"Praia do Silveira opens between ocean and hills","silveira-gallery-caption-3":"Sea, hillside and sand in the daylight","silveira-gallery-caption-4":"A wooden walkway crosses the native vegetation.","silveira-gallery-alt-1":"Aerial view of Praia do Silveira cove, with rocky shore, blue water and a strip of sand.","silveira-gallery-alt-2":"Panoramic view of Praia do Silveira with waves, a long sandy beach and green hills beyond.","silveira-gallery-alt-3":"Beach at golden hour, with warm sand, calm ocean and a forested hillside.","silveira-gallery-alt-4":"Wooden walkway crossing native vegetation toward Praia do Silveira.","gallery-open-label":"Enlarge photo","gallery-close-label":"Close enlarged photo","gallery-dialog-label":"Morada photo gallery",
      "gallery-kicker":"A LITTLE OF THIS PLACE","gallery-title":"The place, in detail.","gallery-cta":"Experience Morada","closing-kicker":"YOUR TIME, YOUR RETREAT","closing-title":"Your next pause<br>could begin here.","closing-cta":"Check dates",
      "footer-line":"Between Silveira’s nature and the vastness of the sea.","footer-contact":"GET IN TOUCH","footer-book-kicker":"YOUR NEXT PAUSE AWAITS","footer-book":"Check availability","footer-location":"Praia do Silveira · Garopaba · Brazil",
      "unit-cabana":"CABIN · OCEAN VIEW","unit-studio":"STUDIO · PARTIAL OCEAN VIEW","unit-cabana-desc":"A spacious cabin for restful days with family. Two bedrooms, a king bed, full kitchen, barbecue, air conditioning and a balcony overlooking the sea.","unit-cabana-desc-one":"A welcoming cabin for relaxed days, with one bedroom, a king bed, full kitchen, barbecue, air conditioning and a balcony overlooking the sea.","unit-studio-desc":"A welcoming studio for a couples’ escape, with a king bed, full kitchen, air conditioning and private balcony surrounded by greenery, with a partial ocean view.","unit-amenity-1":"King bed","unit-amenity-2":"Full kitchen","unit-amenity-3":"Air conditioning","unit-amenity-4":"Wi-Fi","unit-cabana-amenity":"2 bedrooms · balcony with ocean view","unit-cabana-amenity-one":"1 bedroom · balcony with ocean view","unit-studio-amenity":"Studio · balcony with partial ocean view","unit-gallery-label":"A LOOK INSIDE","unit-book-title":"Your Silveira retreat is closer than you think.","unit-book-copy":"Choose your dates and check availability through HSystem.","unit-book-cta":"Check availability","unit-back":"Back","unit-photo-alt":"Interior and details of Morada Prainha accommodation",
      "adult-singular":"adult","adult-plural":"adults","children-none":"No children","child-singular":"child","child-plural":"children","adults":"Adults","children":"Children","child-ages-label":"Set ages","child-age-label":"Child","menu-open":"Open menu","menu-close":"Close menu","required-dates":"Choose your arrival and departure dates."
    },
    fr: {
      "nav-stay":"La pousada","nav-rooms":"Hébergements","nav-experiences":"Expériences","nav-beach":"Praia do Silveira","nav-book":"Réserver","language-label":"Langue",
      "hero-kicker":"PRAIA DO SILVEIRA · GAROPABA, SC","hero-title":"Entre la mer<br>et votre temps.","hero-copy":"Un refuge de nature et d’intimité, ouvert sur l’horizon, pour découvrir Garopaba à votre rythme.","hero-link":"Découvrir la Morada","hero-note":"Un lieu pour respirer plus profondément",
      "booking-kicker":"VOTRE SÉJOUR COMMENCE ICI","booking-title":"Choisissez vos dates","checkin":"Arrivée","checkout":"Départ","guests":"Voyageurs","search":"Voir les disponibilités","booking-close":"Fermer la recherche de dates","booking-note":"La recherche et la réservation se poursuivent sur HSystem.",
      "intro-kicker":"LA MORADA","intro-title":"La nature change le rythme.<br><em>La mer ouvre l’espace.</em>","intro-copy":"Au-dessus de Praia do Silveira, Morada Prainha réunit la Mata Atlântica, l’horizon océanique et le confort d’un séjour pensé pour ralentir. Un lieu intime pour se réveiller avec la lumière naturelle, respirer et laisser la journée suivre son cours.","discover-rooms":"Trouver votre espace",
      "amenity-pool":"Piscine avec vue sur la mer","amenity-stays":"Cabanes et studios privés","amenity-breakfast":"Petit-déjeuner","amenity-nature":"La nature tout autour",
      "pool-kicker":"UN HORIZON À SOI","pool-title":"La piscine rejoint<br>le bleu de l’océan.","pool-copy":"Une baignade sans hâte, la lumière qui change sur l’eau et Praia do Silveira dans le regard. À la Morada, le paysage fait partie du séjour.","pool-cta":"Imaginez votre prochain matin","pool-caption":"Les premiers rayons du jour sur la mer.",
      "stays-kicker":"HÉBERGEMENTS","stays-title":"Un séjour<br><em>à votre image.</em>","stays-copy":"Des cabanes spacieuses pour partager des journées en famille et des studios accueillants pour une escapade à deux. Chaque logement a son rythme, entouré de verdure et proche de la mer.","type-cabana-one":"CABANE · 1 CHAMBRE","type-cabana-two":"CABANE · 2 CHAMBRES","type-studio":"STUDIO · POUR DEUX","card-cabana":"Espace et intimité pour la famille","card-studio":"Un cocon pour une pause à deux","card-link":"Voir le logement","stay-prev":"Hébergements précédents","stay-next":"Autres hébergements","stay-page":"Page",
      "breakfast-kicker":"LE MATIN À LA MORADA","breakfast-title":"Le réveil peut<br>aussi être un rituel.","breakfast-copy":"Pain frais, fruits, saveurs locales et le temps de savourer le premier repas de la journée. Un début tout en douceur, avec le paysage de Silveira à proximité.",
      "moments-kicker":"DE PETITS GRANDS MOMENTS","moments-title":"Séjourner ici<br><em>est une expérience.</em>","moments-copy":"Entre deux baignades, découvrez les espaces qui donnent envie de prolonger le séjour : un massage face à la mer, une pause au jardin, un café sans regarder l’heure.","moment-garden":"Enveloppé de verdure","moment-nature":"La vie de la forêt, tout près","moment-quote":"Certains lieux nous rappellent de respirer avec tout le corps.","moment-massage":"Une pause face à la mer",
      "silveira-kicker":"PRAIA DO SILVEIRA · GAROPABA","silveira-title":"Là où la forêt<br>rencontre la mer.","silveira-copy":"Silveira invite à ralentir à sa manière : l’océan ouvert, les collines verdoyantes et une nature présente à chaque horizon. C’est ici que Morada Prainha a trouvé sa place.","silveira-cta":"Choisir votre hébergement",
      "silveira-gallery-kicker":"PAYSAGES DE SILVEIRA","silveira-gallery-title":"La plage en mille<br><em>nuances d’horizon.</em>","silveira-gallery-copy":"De la baie vue du ciel au sentier entre végétation native et sable, chaque angle révèle un rythme différent de Silveira.","silveira-gallery-caption-1":"La baie vue du ciel, entre mer et côte rocheuse","silveira-gallery-caption-2":"Praia do Silveira s’ouvre entre mer et collines","silveira-gallery-caption-3":"Mer, colline et sable sous la lumière du jour","silveira-gallery-caption-4":"Une passerelle en bois traverse la végétation native.","silveira-gallery-alt-1":"Vue aérienne de la baie de Praia do Silveira, avec côte rocheuse, mer bleue et bande de sable.","silveira-gallery-alt-2":"Vue panoramique de Praia do Silveira, avec vagues, longue plage de sable et collines verdoyantes.","silveira-gallery-alt-3":"La plage à l’heure dorée, avec sable chaud, mer calme et colline couverte de forêt.","silveira-gallery-alt-4":"Passerelle en bois traversant la végétation native en direction de Praia do Silveira.","gallery-open-label":"Agrandir la photo","gallery-close-label":"Fermer la photo agrandie","gallery-dialog-label":"Galerie photo de Morada",
      "gallery-kicker":"UN PEU D’ICI","gallery-title":"Le lieu, dans ses détails.","gallery-cta":"Vivre la Morada","closing-kicker":"VOTRE TEMPS, VOTRE REFUGE","closing-title":"Votre prochaine pause<br>peut commencer ici.","closing-cta":"Voir les dates",
      "footer-line":"Entre la nature de Silveira et l’immensité de la mer.","footer-contact":"CONTACTER LA MORADA","footer-book-kicker":"VOTRE PROCHAINE PAUSE VOUS ATTEND","footer-book":"Voir les disponibilités","footer-location":"Praia do Silveira · Garopaba · Brésil",
      "unit-cabana":"CABANE · VUE MER","unit-studio":"STUDIO · VUE MER PARTIELLE","unit-cabana-desc":"Une cabane spacieuse pour des journées paisibles en famille. Deux chambres, un lit king, une cuisine équipée, un barbecue, la climatisation et un balcon avec vue sur la mer.","unit-cabana-desc-one":"Une cabane accueillante pour des journées paisibles, avec une chambre, un lit king, une cuisine équipée, un barbecue, la climatisation et un balcon avec vue sur la mer.","unit-studio-desc":"Un studio accueillant pour une escapade à deux, avec un lit king, une cuisine équipée, la climatisation et un balcon privé entouré de verdure, avec vue partielle sur la mer.","unit-amenity-1":"Lit king","unit-amenity-2":"Cuisine équipée","unit-amenity-3":"Climatisation","unit-amenity-4":"Wi-Fi","unit-cabana-amenity":"2 chambres · balcon avec vue mer","unit-cabana-amenity-one":"1 chambre · balcon avec vue mer","unit-studio-amenity":"Studio · balcon avec vue mer partielle","unit-gallery-label":"À L’INTÉRIEUR","unit-book-title":"Votre refuge à Silveira est tout proche.","unit-book-copy":"Choisissez vos dates et consultez les disponibilités via HSystem.","unit-book-cta":"Voir les disponibilités","unit-back":"Retour","unit-photo-alt":"Intérieur et détails de l’hébergement Morada Prainha",
      "adult-singular":"adulte","adult-plural":"adultes","children-none":"Aucun enfant","child-singular":"enfant","child-plural":"enfants","adults":"Adultes","children":"Enfants","child-ages-label":"Indiquer les âges","child-age-label":"Enfant","menu-open":"Ouvrir le menu","menu-close":"Fermer le menu","required-dates":"Choisissez vos dates d’arrivée et de départ."
    },
    es: {
      "nav-stay":"La posada","nav-rooms":"Alojamientos","nav-experiences":"Experiencias","nav-beach":"Praia do Silveira","nav-book":"Reservar","language-label":"Idioma",
      "hero-kicker":"PRAIA DO SILVEIRA · GAROPABA, SC","hero-title":"Entre el mar<br>y tu propio tiempo.","hero-copy":"Un refugio de naturaleza y privacidad, abierto al horizonte, para vivir Garopaba sin prisa.","hero-link":"Conoce Morada","hero-note":"Un lugar para respirar más profundo",
      "booking-kicker":"TU ESTADÍA EMPIEZA AQUÍ","booking-title":"Encuentra tus fechas","checkin":"Llegada","checkout":"Salida","guests":"Huéspedes","search":"Consultar disponibilidad","booking-close":"Cerrar búsqueda de fechas","booking-note":"La búsqueda y la reserva continúan en HSystem.",
      "intro-kicker":"MORADA","intro-title":"La naturaleza cambia el ritmo.<br><em>El mar abre espacio.</em>","intro-copy":"En lo alto de Praia do Silveira, Morada Prainha reúne el verde de la Mata Atlántica, el horizonte del océano y la comodidad de una estadía pensada para bajar el ritmo. Un lugar íntimo para despertar con luz natural, respirar profundo y dejar que el día transcurra.","discover-rooms":"Encuentra tu espacio",
      "amenity-pool":"Piscina con vista al mar","amenity-stays":"Cabañas y estudios privados","amenity-breakfast":"Desayuno","amenity-nature":"Naturaleza por todos lados",
      "pool-kicker":"UN HORIZONTE PROPIO","pool-title":"La piscina se une<br>al azul del océano.","pool-copy":"Un baño sin prisa, la luz que cambia sobre el agua y Praia do Silveira a la vista. En Morada, el paisaje es parte de la estadía.","pool-cta":"Imagina tu próxima mañana","pool-caption":"El primer sol del día sobre el mar.",
      "stays-kicker":"ALOJAMIENTOS","stays-title":"Una forma de hospedarte<br><em>hecha para ti.</em>","stays-copy":"Cabañas espaciosas para compartir días en familia y estudios acogedores para una pausa en pareja. Cada espacio tiene su propio ritmo, rodeado de verde y cerca del mar.","type-cabana-one":"CABAÑA · 1 DORMITORIO","type-cabana-two":"CABAÑA · 2 DORMITORIOS","type-studio":"ESTUDIO · PARA DOS","card-cabana":"Espacio y privacidad para la familia","card-studio":"Calidez para una pausa en pareja","card-link":"Ver alojamiento","stay-prev":"Alojamientos anteriores","stay-next":"Más alojamientos","stay-page":"Página",
      "breakfast-kicker":"LA MAÑANA EN MORADA","breakfast-title":"Despertar también<br>puede ser un ritual.","breakfast-copy":"Pan fresco, frutas, sabores locales y tiempo para disfrutar la primera comida del día. Un comienzo tranquilo, con el paisaje de Silveira siempre cerca.",
      "moments-kicker":"PEQUEÑOS GRANDES MOMENTOS","moments-title":"Quedarse aquí<br><em>es una experiencia.</em>","moments-copy":"Entre un baño y otro, descubre los espacios que invitan a prolongar la estadía: un masaje con vista al mar, una pausa en el jardín, un café sin mirar el reloj.","moment-garden":"Verde que abraza","moment-nature":"La vida del bosque, cerca","moment-quote":"Hay lugares que nos recuerdan respirar con todo el cuerpo.","moment-massage":"Una pausa con vista al mar",
      "silveira-kicker":"PRAIA DO SILVEIRA · GAROPABA","silveira-title":"Donde el bosque<br>encuentra el mar.","silveira-copy":"Silveira tiene su manera de invitar a la pausa: océano abierto, colinas verdes y naturaleza presente en cada horizonte. Aquí Morada Prainha encontró su lugar.","silveira-cta":"Elige tu alojamiento",
      "silveira-gallery-kicker":"PAISAJES DE SILVEIRA","silveira-gallery-title":"La playa en muchos<br><em>tonos de horizonte.</em>","silveira-gallery-copy":"Desde la ensenada vista desde arriba hasta el sendero entre la vegetación nativa y la arena, cada ángulo revela un ritmo distinto de Silveira.","silveira-gallery-caption-1":"La ensenada desde arriba, entre el mar y el acantilado","silveira-gallery-caption-2":"Praia do Silveira se abre entre el mar y las colinas","silveira-gallery-caption-3":"Mar, ladera y arena bajo la luz del día","silveira-gallery-caption-4":"Una pasarela de madera cruza la vegetación nativa.","silveira-gallery-alt-1":"Vista aérea de la ensenada de Praia do Silveira, con costa rocosa, mar azul y una franja de arena.","silveira-gallery-alt-2":"Panorámica de Praia do Silveira con olas, una larga playa de arena y colinas verdes al fondo.","silveira-gallery-alt-3":"La playa al atardecer, con arena dorada, mar tranquilo y una colina cubierta de bosque.","silveira-gallery-alt-4":"Pasarela de madera entre la vegetación nativa hacia Praia do Silveira.","gallery-open-label":"Ampliar foto","gallery-close-label":"Cerrar foto ampliada","gallery-dialog-label":"Galería de fotos de Morada",
      "gallery-kicker":"UN POCO DE AQUÍ","gallery-title":"El lugar, en cada detalle.","gallery-cta":"Vive Morada","closing-kicker":"TU TIEMPO, TU REFUGIO","closing-title":"Tu próxima pausa<br>puede empezar aquí.","closing-cta":"Consultar fechas",
      "footer-line":"Entre la naturaleza de Silveira y la inmensidad del mar.","footer-contact":"CONTACTA CON MORADA","footer-book-kicker":"TU PRÓXIMA PAUSA TE ESPERA","footer-book":"Consultar disponibilidad","footer-location":"Praia do Silveira · Garopaba · Brasil",
      "unit-cabana":"CABAÑA · VISTA AL MAR","unit-studio":"ESTUDIO · VISTA PARCIAL AL MAR","unit-cabana-desc":"Una cabaña amplia para disfrutar días tranquilos en familia. Dos dormitorios, cama king, cocina completa, parrilla, aire acondicionado y balcón con vista al mar.","unit-cabana-desc-one":"Una cabaña acogedora para días tranquilos, con un dormitorio, cama king, cocina completa, parrilla, aire acondicionado y balcón con vista al mar.","unit-studio-desc":"Un estudio acogedor para una escapada en pareja, con cama king, cocina completa, aire acondicionado y balcón privado rodeado de vegetación, con vista parcial al mar.","unit-amenity-1":"Cama king","unit-amenity-2":"Cocina completa","unit-amenity-3":"Aire acondicionado","unit-amenity-4":"Wi-Fi","unit-cabana-amenity":"2 dormitorios · balcón con vista al mar","unit-cabana-amenity-one":"1 dormitorio · balcón con vista al mar","unit-studio-amenity":"Estudio · balcón con vista parcial al mar","unit-gallery-label":"UN VISTAZO AL INTERIOR","unit-book-title":"Tu refugio en Silveira está más cerca.","unit-book-copy":"Elige las fechas y consulta la disponibilidad en HSystem.","unit-book-cta":"Consultar disponibilidad","unit-back":"Volver","unit-photo-alt":"Interior y detalles del alojamiento Morada Prainha",
      "adult-singular":"adulto","adult-plural":"adultos","children-none":"Sin niños","child-singular":"niño","child-plural":"niños","adults":"Adultos","children":"Niños","child-ages-label":"Indicar edades","child-age-label":"Niño/a","menu-open":"Abrir menú","menu-close":"Cerrar menú","required-dates":"Selecciona las fechas de llegada y salida."
    }
  };

  var retouchedPhotoIndices = {
    "cabana-1":[],
    "cabana-3":[1,2,3,4,5,6,9,10],
    "cabana-4":[1,3,4,5,6,7,8,9,10],
    "cabana-5":[1,2,3,6,7,8,9,10,11,12],
    "cabana-6":[1,2],
    "studio-1":[1,2,3,4,5,6,7],
    "studio-2":[2,3],
    "studio-3":[1,2,3,4,5,6,7,8,9],
    "studio-4":[1,2,3,4,5,6]
  };
  var accommodationPhoto = function (slug, index) {
    var file = slug + "-gallery-" + String(index).padStart(2, "0") + ".webp";
    if ((retouchedPhotoIndices[slug] || []).includes(index)) file = file.replace(".webp", "-retouched.webp");
    return "acomodacoes/" + file;
  };
  var accommodationPhotos = function (slug, count) {
    return Array.from({length:count}, function (_, index) { return accommodationPhoto(slug, index + 1); });
  };
  var unitGalleryLabels = {
    pt:{open:"Ampliar foto",close:"Fechar galeria ampliada",previous:"Foto anterior",next:"Próxima foto",dialog:"Galeria ampliada da acomodação"},
    en:{open:"Enlarge photo",close:"Close enlarged gallery",previous:"Previous photo",next:"Next photo",dialog:"Enlarged accommodation gallery"},
    fr:{open:"Agrandir la photo",close:"Fermer la galerie agrandie",previous:"Photo précédente",next:"Photo suivante",dialog:"Galerie agrandie de l’hébergement"},
    es:{open:"Ampliar foto",close:"Cerrar galería ampliada",previous:"Foto anterior",next:"Foto siguiente",dialog:"Galería ampliada del alojamiento"}
  };
  var stays = [
    { slug:"cabana-1", name:"Cabana 1", kind:"cabana", rooms:2, photo:accommodationPhoto("cabana-1", 11), gallery:[1,2,3,6,7,8,9,10,12,13].map(function (index) { return accommodationPhoto("cabana-1", index); }) },
    { slug:"cabana-3", name:"Cabana 3", kind:"cabana", rooms:2, photo:accommodationPhoto("cabana-3", 1), gallery:accommodationPhotos("cabana-3", 10) },
    { slug:"cabana-4", name:"Cabana 4", kind:"cabana", rooms:1, photo:accommodationPhoto("cabana-4", 3), gallery:accommodationPhotos("cabana-4", 10) },
    { slug:"cabana-5", name:"Cabana 5", kind:"cabana", rooms:1, photo:accommodationPhoto("cabana-5", 3), gallery:accommodationPhotos("cabana-5", 12) },
    { slug:"cabana-6", name:"Cabana 6", kind:"cabana", rooms:2, photo:accommodationPhoto("cabana-6", 1), gallery:[accommodationPhoto("cabana-6", 1),accommodationPhoto("cabana-6", 2),"acomodacoes/cabana-6-gallery-03.webp","acomodacoes/cabana-6-2-retouched.webp"] },
    { slug:"studio-1", name:"Studio 1", kind:"studio", photo:accommodationPhoto("studio-1", 3), gallery:accommodationPhotos("studio-1", 10) },
    { slug:"studio-2", name:"Studio 2", kind:"studio", photo:accommodationPhoto("studio-2", 1), gallery:accommodationPhotos("studio-2", 6) },
    { slug:"studio-3", name:"Studio 3", kind:"studio", photo:accommodationPhoto("studio-3", 6), gallery:accommodationPhotos("studio-3", 10) },
    { slug:"studio-4", name:"Studio 4", kind:"studio", photo:accommodationPhoto("studio-4", 4), gallery:accommodationPhotos("studio-4", 7) }
  ];

  function currentLanguage() {
    return localStorage.getItem("morada-language") || "pt";
  }

  function applyLanguage(lang) {
    var pack = translations[lang] || translations.pt;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (pack[key]) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (pack[key]) el.innerHTML = pack[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (pack[key]) el.alt = pack[key];
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria-label");
      if (pack[key]) el.setAttribute("aria-label", pack[key]);
    });
    var beachDialog = document.getElementById("beach-lightbox");
    if (beachDialog) beachDialog.setAttribute("aria-label", pack["gallery-dialog-label"]);
    document.querySelectorAll("[data-gallery-open]").forEach(function (button) { button.setAttribute("aria-label", pack["gallery-open-label"]); });
    document.querySelectorAll("[data-gallery-close]").forEach(function (button) { button.setAttribute("aria-label", pack["gallery-close-label"]); });
    document.querySelectorAll(".language-picker select").forEach(function (selector) { selector.value = lang; });
    renderStayCards(lang);
    updateGuestOptions(lang);
    updateChildAgeFields(lang);
    var body = document.body;
    if (body.dataset.page === "stay") renderUnit(lang);
  }

  function renderStayCards(lang) {
    var grid = document.getElementById("stay-grid");
    if (!grid) return;
    var pack = translations[lang] || translations.pt;
    grid.innerHTML = stays.map(function (stay) {
      var typeText = stay.kind === "cabana" ? pack[stay.rooms === 1 ? "type-cabana-one" : "type-cabana-two"] : pack["type-studio"];
      var detailText = stay.kind === "cabana" ? pack["card-cabana"] : pack["card-studio"];
      return '<article class="stay-card">' +
        '<a class="stay-card__image" href="acomodacoes/' + stay.slug + '.html" aria-label="' + pack["card-link"] + ': ' + stay.name + '">' +
          '<img src="assets/fotos/' + stay.photo + '" alt="' + stay.name + ' na Morada Prainha" loading="lazy">' +
          '<span class="stay-card__type">' + typeText + '</span>' +
        '</a>' +
        '<div class="stay-card__info"><span class="stay-card__name">' + stay.name + '</span><a class="stay-card__arrow" href="acomodacoes/' + stay.slug + '.html" aria-label="' + pack["card-link"] + ': ' + stay.name + '">↗</a></div>' +
        '<p class="stay-card__description">' + detailText + '</p>' +
      '</article>';
    }).join("");
    grid.querySelectorAll(".stay-card").forEach(function (card, index) {
      window.setTimeout(function () { card.classList.add("is-visible"); }, index * 65 + 25);
    });
  }

  function renderUnit(lang) {
    var pack = translations[lang] || translations.pt;
    var slug = document.body.dataset.unit;
    var stay = stays.find(function (item) { return item.slug === slug; });
    if (!stay) return;
    var isCabana = stay.kind === "cabana";
    var title = stay.name;
    var description = isCabana ? pack[stay.rooms === 1 ? "unit-cabana-desc-one" : "unit-cabana-desc"] : pack["unit-studio-desc"];
    var titleEl = document.querySelector("[data-unit-title]");
    var descEl = document.querySelector("[data-unit-description]");
    var typeEl = document.querySelector("[data-unit-type]");
    var metaEl = document.querySelector("[data-unit-meta]");
    var heroImage = document.querySelector("[data-unit-hero]");
    var gallery = document.querySelector("[data-unit-gallery]");
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = description;
    if (typeEl) typeEl.textContent = isCabana ? pack["unit-cabana"] : pack["unit-studio"];
    if (metaEl) metaEl.textContent = isCabana ? pack[stay.rooms === 1 ? "unit-cabana-amenity-one" : "unit-cabana-amenity"] : pack["unit-studio-amenity"];
    if (heroImage) {
      heroImage.src = "../assets/fotos/" + stay.photo;
      heroImage.alt = pack["unit-photo-alt"] + " — " + title;
    }
    if (gallery) {
      var uniqueGallery = Array.from(new Set(stay.gallery || [])).filter(function (photo) {
        return photo !== stay.photo;
      });
      gallery.innerHTML = uniqueGallery.map(function (photo, index) {
        var alt = pack["unit-photo-alt"] + ' — ' + title + ', foto ' + (index + 2);
        return '<button class="unit-gallery__item" type="button" data-unit-gallery-open data-photo="../assets/fotos/' + photo + '" aria-label="' + labelsForGallery(lang).open + ' ' + (index + 2) + '"><img src="../assets/fotos/' + photo + '" alt="' + alt + '" loading="lazy" decoding="async"><span class="unit-gallery__zoom" aria-hidden="true">+</span></button>';
      }).join("");
      gallery.querySelectorAll(".unit-gallery__item").forEach(function (button) {
        var image = button.querySelector("img");
        var setOrientation = function () { button.classList.toggle("is-portrait", image.naturalHeight > image.naturalWidth); };
        if (image.complete) setOrientation();
        else image.addEventListener("load", setOrientation, { once: true });
      });
      setupUnitGalleryLightbox(gallery, lang, title);
    }
    document.title = title + " | Morada Prainha";
  }

  function setupUnitGalleryLightbox(gallery, lang, title) {
    if (!gallery) return;
    var labels = unitGalleryLabels[lang] || unitGalleryLabels.pt;
    var dialog = document.getElementById("unit-lightbox");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "unit-lightbox";
      dialog.className = "unit-lightbox";
      dialog.innerHTML = '<button class="unit-lightbox__close" type="button" data-unit-lightbox-close aria-label="' + labels.close + '">×</button><button class="unit-lightbox__nav unit-lightbox__nav--previous" type="button" data-unit-lightbox-previous>' + labels.previous + '</button><figure class="unit-lightbox__figure"><img data-unit-lightbox-image alt=""><figcaption><span data-unit-lightbox-caption></span><span class="unit-lightbox__counter" data-unit-lightbox-counter></span></figcaption></figure><button class="unit-lightbox__nav unit-lightbox__nav--next" type="button" data-unit-lightbox-next>' + labels.next + '</button>';
      dialog.setAttribute("aria-label", labels.dialog + " — " + title);
      document.body.appendChild(dialog);
    }
    dialog.setAttribute("aria-label", labels.dialog + " — " + title);
    dialog.querySelector("[data-unit-lightbox-close]").setAttribute("aria-label", labels.close);
    dialog.querySelector("[data-unit-lightbox-previous]").textContent = labels.previous;
    dialog.querySelector("[data-unit-lightbox-next]").textContent = labels.next;
    var image = dialog.querySelector("[data-unit-lightbox-image]");
    var caption = dialog.querySelector("[data-unit-lightbox-caption]");
    var counter = dialog.querySelector("[data-unit-lightbox-counter]");
    var current = 0;
    var items = function () { return Array.from(gallery.querySelectorAll("[data-unit-gallery-open]")); };
    var show = function (index) {
      var photos = items();
      if (!photos.length) return;
      current = (index + photos.length) % photos.length;
      var trigger = photos[current];
      var thumbnail = trigger.querySelector("img");
      image.src = trigger.getAttribute("data-photo");
      image.alt = thumbnail ? thumbnail.alt : labels.dialog;
      caption.textContent = thumbnail ? thumbnail.alt : title;
      counter.textContent = (current + 1) + " / " + photos.length;
    };
    if (gallery.dataset.lightboxReady === "true") return;
    gallery.dataset.lightboxReady = "true";
    gallery.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-unit-gallery-open]");
      if (!trigger) return;
      var photos = items();
      show(photos.indexOf(trigger));
      if (!dialog.open) dialog.showModal();
    });
    dialog.querySelector("[data-unit-lightbox-close]").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector("[data-unit-lightbox-previous]").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector("[data-unit-lightbox-next]").addEventListener("click", function () { show(current + 1); });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { event.preventDefault(); show(current - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(current + 1); }
    });
  }

  function labelsForGallery(lang) {
    return unitGalleryLabels[lang] || unitGalleryLabels.pt;
  }

  function updateGuestOptions(lang) {
    var adultSelect = document.getElementById("adults");
    var childSelect = document.getElementById("children");
    var pack = translations[lang] || translations.pt;
    if (adultSelect) Array.prototype.forEach.call(adultSelect.options, function (option) {
      var count = Number(option.value);
      option.textContent = count + " " + (count === 1 ? pack["adult-singular"] : pack["adult-plural"]);
    });
    if (childSelect) Array.prototype.forEach.call(childSelect.options, function (option) {
      var count = Number(option.value);
      option.textContent = count === 0 ? pack["children-none"] : count + " " + (count === 1 ? pack["child-singular"] : pack["child-plural"]);
    });
  }

  function updateChildAgeFields(lang) {
    var childSelect = document.getElementById("children");
    var agePicker = document.getElementById("child-ages");
    var ageList = document.getElementById("child-age-list");
    if (!childSelect || !agePicker || !ageList) return;
    var count = Number(childSelect.value) || 0;
    var pack = translations[lang] || translations.pt;
    var previousAges = Array.prototype.map.call(ageList.querySelectorAll("select"), function (select) { return select.value; });
    agePicker.hidden = count === 0;
    if (count === 0) {
      agePicker.open = false;
      ageList.innerHTML = "";
      return;
    }
    ageList.innerHTML = Array.from({length:count}, function (_, index) {
      var ageOptions = Array.from({length:18}, function (__, age) {
        return '<option value="' + age + '">' + age + '</option>';
      }).join("");
      var label = pack["child-age-label"] + " " + (index + 1);
      return '<label class="booking-child-ages__row" for="child-age-' + (index + 1) + '"><span>' + label + '</span><select id="child-age-' + (index + 1) + '" name="childrenage" aria-label="' + label + '">' + ageOptions + '</select></label>';
    }).join("");
    Array.prototype.forEach.call(ageList.querySelectorAll("select"), function (select, index) {
      select.value = previousAges[index] || "0";
    });
  }

  document.querySelectorAll(".language-picker select").forEach(function (languageSelector) {
    languageSelector.addEventListener("change", function (event) {
      localStorage.setItem("morada-language", event.target.value);
      applyLanguage(event.target.value);
    });
  });

  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? translations[currentLanguage()]["menu-open"] : translations[currentLanguage()]["menu-close"]);
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  var header = document.querySelector(".site-header");
  var bookingWrap = document.querySelector(".booking-wrap");
  var bookingBottom = bookingWrap ? bookingWrap.getBoundingClientRect().bottom + window.scrollY : 0;
  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (bookingWrap) {
      var fixed = window.matchMedia("(max-width: 760px)").matches || window.scrollY > bookingBottom + 18;
      bookingWrap.classList.toggle("is-fixed", fixed);
      document.body.classList.toggle("has-fixed-booking", fixed);
      if (!fixed) bookingWrap.classList.remove("is-expanded");
      var bookingToggle = bookingWrap.querySelector(".booking-submit");
      if (bookingToggle) bookingToggle.setAttribute("aria-expanded", String(fixed && bookingWrap.classList.contains("is-expanded")));
    }
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  var revealObserver;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.is-visible), [data-reveal-item]:not(.is-visible)").forEach(function (element) { revealObserver.observe(element); });
  } else {
    document.querySelectorAll(".reveal, [data-reveal-item]").forEach(function (element) { element.classList.add("is-visible"); });
  }
  document.querySelectorAll(".silveira-gallery__grid, .moments-grid, .gallery-grid, .amenities-strip").forEach(function (grid) {
    grid.querySelectorAll("[data-reveal-item]").forEach(function (item, index) { item.style.setProperty("--reveal-delay", (index * 95) + "ms"); });
  });

  var heroVideo = document.querySelector(".hero__video");
  var parallaxImages = document.querySelectorAll("[data-parallax]");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (!reduceMotion && heroVideo) heroVideo.style.setProperty("--hero-y", Math.min(window.scrollY * 0.12, 90) + "px");
      if (!reduceMotion) parallaxImages.forEach(function (frame) {
        var rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var offset = Math.max(-34, Math.min(34, (rect.top - window.innerHeight * .5) * -.055));
        frame.style.setProperty("--photo-y", offset + "px");
      });
      updateHeader();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", function () {
    if (bookingWrap && !bookingWrap.classList.contains("is-fixed")) bookingBottom = bookingWrap.getBoundingClientRect().bottom + window.scrollY;
  }, { passive: true });

  var checkin = document.getElementById("checkin");
  var checkout = document.getElementById("checkout");
  function openDatePicker(input) {
    if (!input || typeof input.showPicker !== "function") return;
    try { input.showPicker(); } catch (_) {}
  }
  [checkin, checkout].forEach(function (dateInput) {
    if (!dateInput) return;
    var dateField = dateInput.closest(".booking-field");
    if (dateField) dateField.addEventListener("pointerdown", function (event) {
      if (event.button === 0) openDatePicker(dateInput);
    });
    dateInput.addEventListener("click", function (event) {
      if (event.detail === 0) openDatePicker(dateInput);
    });
  });
  function localDateString(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }
  var today = new Date();
  if (checkin) {
    checkin.min = localDateString(today);
    checkin.addEventListener("change", function () {
      if (!checkout) return;
      var arrival = new Date(checkin.value + "T00:00:00");
      arrival.setDate(arrival.getDate() + 1);
      checkout.min = localDateString(arrival);
      if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
    });
  }
  var bookingForm = document.getElementById("booking-form");
  var childSelect = document.getElementById("children");
  if (childSelect) childSelect.addEventListener("change", function () { updateChildAgeFields(currentLanguage()); });
  if (bookingForm) {
    var bookingToggle = bookingForm.querySelector(".booking-submit");
    var bookingCollapse = bookingForm.querySelector(".booking-collapse");
    if (bookingToggle) bookingToggle.addEventListener("click", function (event) {
      if (!bookingWrap || !bookingWrap.classList.contains("is-fixed") || !window.matchMedia("(max-width: 760px)").matches || bookingWrap.classList.contains("is-expanded")) return;
      event.preventDefault();
      bookingWrap.classList.add("is-expanded");
      bookingToggle.setAttribute("aria-expanded", "true");
    });
    if (bookingCollapse) bookingCollapse.addEventListener("click", function () {
      if (!bookingWrap) return;
      bookingWrap.classList.remove("is-expanded");
      if (bookingToggle) bookingToggle.setAttribute("aria-expanded", "false");
    });
    bookingForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!checkin.value || !checkout.value) {
        alert(translations[currentLanguage()]["required-dates"]);
        return;
      }
      function hsystemDate(value) {
        var parts = value.split("-");
        return parts[2] + "/" + parts[1] + "/" + parts[0];
      }
      var bookingUrl = new URL("https://hbook.hsystem.com.br/booking");
      bookingUrl.searchParams.set("companyId", "61c373129151e68342542766");
      bookingUrl.searchParams.set("checkin", hsystemDate(checkin.value));
      bookingUrl.searchParams.set("checkout", hsystemDate(checkout.value));
      bookingUrl.searchParams.set("adults", document.getElementById("adults").value);
      bookingUrl.searchParams.set("children", childSelect ? childSelect.value : "0");
      if (childSelect && Number(childSelect.value) > 0) {
        Array.prototype.forEach.call(document.querySelectorAll("#child-age-list select"), function (ageSelect) {
          bookingUrl.searchParams.append("childrenage", ageSelect.value);
        });
      }
      bookingUrl.searchParams.set("language", currentLanguage());
      window.open(bookingUrl.toString(), "_blank", "noopener");
    });
  }

  var beachLightbox = document.getElementById("beach-lightbox");
  if (beachLightbox) {
    var beachLightboxImage = document.getElementById("beach-lightbox-image");
    var beachLightboxCaption = document.getElementById("beach-lightbox-caption");
    document.querySelectorAll("[data-gallery-open]").forEach(function (button) {
      button.addEventListener("click", function () {
        var source = button.getAttribute("data-photo");
        var thumbnail = button.querySelector("img");
        var container = button.closest("figure, .moment-card");
        var caption = container && container.querySelector("figcaption, .moment-caption");
        beachLightboxImage.src = source || (thumbnail && thumbnail.currentSrc) || "";
        beachLightboxImage.alt = thumbnail ? thumbnail.alt : "Foto da Morada Prainha";
        beachLightboxCaption.textContent = caption ? caption.textContent.trim() : (thumbnail ? thumbnail.alt : "");
        if (typeof beachLightbox.showModal === "function") beachLightbox.showModal();
      });
    });
    beachLightbox.querySelectorAll("[data-gallery-close]").forEach(function (button) {
      button.addEventListener("click", function () { beachLightbox.close(); });
    });
    beachLightbox.addEventListener("click", function (event) {
      if (event.target === beachLightbox) beachLightbox.close();
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  applyLanguage(currentLanguage());
})();

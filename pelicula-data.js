/* ==========================================================================
   NUESTRA SANGRE Y NUESTRA LUZ — PARA TI, CATA
   Datos del Documental Familiar en Español de México (15 Escenas · 45 Tiempos)
   100% Verificado en Fuentes Primarias · Cero Jerga Técnica · Trato: "Cata"
   ========================================================================== */

window.PELICULA_CATA = (function () {
  'use strict';

  const BRANCHES = {
    generacion: {
      id: 'generacion',
      label: 'Tu Generación y Tu Familia',
      shortLabel: 'Tu Familia',
      color: '#E5C07B',
      rose: '#D9957A',
      softBg: 'rgba(229, 192, 123, 0.14)',
      border: 'rgba(229, 192, 123, 0.45)'
    },
    balderas: {
      id: 'balderas',
      label: 'Rama Balderas · Papá Pedro y Abuelo Francisco',
      shortLabel: 'Rama Balderas',
      color: '#D98C64',
      rose: '#D9957A',
      softBg: 'rgba(217, 140, 100, 0.16)',
      border: 'rgba(217, 140, 100, 0.48)'
    },
    arteaga: {
      id: 'arteaga',
      label: 'Rama Arteaga · Tu Abuela Martina',
      shortLabel: 'Rama Arteaga',
      color: '#74A383',
      rose: '#8DB89A',
      softBg: 'rgba(116, 163, 131, 0.16)',
      border: 'rgba(116, 163, 131, 0.48)'
    },
    toledo_cuitzeo: {
      id: 'toledo_cuitzeo',
      label: 'Rama Toledo–Ferreira · Cuitzeo y 1585',
      shortLabel: 'Rama Toledo y Ferreira',
      color: '#6DA4D4',
      rose: '#8FBCE3',
      softBg: 'rgba(109, 164, 212, 0.16)',
      border: 'rgba(109, 164, 212, 0.50)'
    }
  };

  const STEPS = [
    { index: 0, label: 'TÚ Y VICKY', years: '1960–2009', scenes: [1, 2, 3] },
    { index: 1, label: 'TU PAPÁ', years: '1921–1954', scenes: [4, 5] },
    { index: 2, label: 'TUS ABUELOS', years: '1888–1961', scenes: [6, 7, 8] },
    { index: 3, label: 'MICHOACÁN ANTIGUO', years: '1701–1864', scenes: [9, 10, 11] },
    { index: 4, label: '1585 · EL ORIGEN', years: '1530s–Hoy', scenes: [12, 13, 14, 15] }
  ];

  const SCENES = [
    /* ======================== ESCENA 1 ======================== */
    {
      id: 1,
      slug: 'para-ti-cata',
      title: 'Para Ti, Cata',
      stepIndex: 0,
      stepLabel: 'TÚ Y VICKY',
      branchId: 'generacion',
      mood: 'hogar',
      era: 'Ciudad Acuña, 2009 · Hoy',
      kicker: 'PARA TI, CATA · CIUDAD ACUÑA, 2009',
      audioSrc: 'audio/escena_01.mp3',
      dur: 48.59,
      beatStarts: [0.0, 14.87, 28.49],
      beatDurs: [13.84, 12.56, 18.13],
      breadcrumbChain: ['Cata', 'Tu hermana: Vicky', 'Tu sobrino: Frank'],
      activeIndex: 0,
      beats: [
        {
          start: 0.0,
          dur: 13.84,
          visualIndex: 0,
          text: 'Cata, esta pequeña película es un regalo que hice pensando en ti — para darte las gracias por todo el cariño que siempre me has dado y para compartir contigo un tesoro de nuestra familia que te va a llenar el corazón de asombro.'
        },
        {
          start: 14.87,
          dur: 12.56,
          visualIndex: 1,
          text: 'Tú dedicaste tu vida a cuidar a los demás como enfermera, formada en la Universidad Michoacana, siempre con esa nobleza tranquila que sostiene a la familia sin pedir nada a cambio.'
        },
        {
          start: 28.49,
          dur: 18.13,
          visualIndex: 2,
          text: 'Mira esta foto del veintinueve de mayo de dos mil nueve en Ciudad Acuña: yo cumplía seis años, rodeado de pizza y un mantel del Hombre Araña, y el periódico escribió con toda claridad que aquella fiesta la habían preparado con todo cariño mis papás y "su tía Catalina Balderas".'
        }
      ],
      visuals: [
        {
          img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_felicidad_group.jpg',
          fit: 'cover',
          pos: '50% 35%',
          kb: 'kb-zoom-in',
          whoBadge: 'Un regalo de familia · Para ti, Cata',
          caption: 'Una historia familiar contada con calma, con todo el cariño de tu sobrino Frank.',
          secondary: {
            kind: 'quote',
            eyebrow: 'DEDICATORIA',
            quote: '«Para ti, Cata — gracias por cuidar siempre de todos con esa ternura silenciosa.»',
            meta: '15 capítulos · ~15 minutos · Español de México'
          }
        },
        {
          img: 'assets/place_umsnh_san_nicolas.jpg',
          fit: 'cover',
          pos: '50% 42%',
          kb: 'kb-pan-right',
          whoBadge: 'Universidad Michoacana · Escuela de Enfermería',
          caption: 'Tus años de vocación y servicio en Morelia, cuidando la vida de los demás.',
          secondary: {
            kind: 'quote',
            eyebrow: 'VOCACIÓN NICOLAITA',
            quote: '«El Paso de la Luz: ciencia, humanidad y manos generosas al servicio de quien sufre.»',
            meta: 'Escuela de Enfermería · UMSNH, Morelia'
          }
        },
        {
          img: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: '29 de mayo de 2009 · Fiesta de 6 años de Frank',
          caption: 'Periódico Zócalo, Ciudad Acuña: «preparada con cariño por sus papás y su tía Catalina Balderas».',
          recordSrc: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg',
            pos: '50% 30%',
            caption: 'Vicky y Frank pequeño · años llenos de alegría en familia'
          }
        }
      ],
      records: [
        {
          src: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg',
          title: 'Fiesta de 6 años de Frank en Periódico Zócalo (2009)',
          date: '29 de mayo de 2009',
          place: 'Ciudad Acuña, Coahuila',
          whoForCata: 'Tú (Cata), Vicky, Frank Sr. y tu sobrino Frank',
          queCuenta: 'Publicación social del Periódico Zócalo celebrando el cumpleaños número seis de Frank Emanuel en Ciudad Acuña. La nota menciona expresamente el cariño con que la fiesta fue organizada por sus papás y «su tía Catalina Balderas».',
          lecturaClara: 'Nota del Periódico Zócalo (29 de mayo de 2009, Ciudad Acuña):\nCelebración de los 6 años de Frank Emanuel, rodeado de amigos, pizza y pastel, con el reconocimiento especial a sus padres y a su tía Catalina Balderas por el cariño puesto en cada detalle.',
          fuente: 'Archivo hemerográfico · Periódico Zócalo, Ciudad Acuña, 29 de mayo de 2009.'
        },
        {
          src: 'assets/place_umsnh_san_nicolas.jpg',
          title: 'Universidad Michoacana de San Nicolás de Hidalgo (UMSNH)',
          date: 'Fundada en 1540 · Época de Cata y Vicky',
          place: 'Morelia, Michoacán',
          whoForCata: 'Casa de estudios de Cata (Enfermería) y Vicky (Ingeniería Química)',
          queCuenta: 'El histórico Colegio de San Nicolás simboliza la tradición nicolaita que compartieron tú y tu hermana Vicky en Morelia: tú en la Escuela de Enfermería (Calzada Ventura Puente y prácticas en el Hospital Civil «Dr. Miguel Silva») y Vicky en Ingeniería Química.',
          lecturaClara: 'Dos hermanas Balderas Sánchez formadas en la Universidad Michoacana:\n• Catalina Balderas Sánchez — Escuela de Enfermería de la UMSNH.\n• Eduviges «Vicky» Balderas Sánchez — Ingeniería Química, UMSNH (Cédula 1344431).',
          fuente: 'Memoria familiar confirmada y registros históricos de la UMSNH, Morelia.'
        }
      ]
    },

    /* ======================== ESCENA 2 ======================== */
    {
      id: 2,
      slug: 'dos-hermanas-en-la-cantera-rosa',
      title: 'Dos Hermanas en la Cantera Rosa',
      stepIndex: 0,
      stepLabel: 'TÚ Y VICKY',
      branchId: 'generacion',
      mood: 'horizonte',
      era: 'Morelia, Michoacán · Años 80',
      kicker: 'TÚ Y VICKY · MORELIA, MICHOACÁN',
      audioSrc: 'audio/escena_02.mp3',
      dur: 64.26,
      beatStarts: [0.0, 22.26, 42.85],
      beatDurs: [21.24, 19.54, 19.43],
      breadcrumbChain: ['Cata (Enfermería)', 'Tu hermana: Vicky (Ing. Química)', 'Morelia · UMSNH'],
      activeIndex: 1,
      beats: [
        {
          start: 0.0,
          dur: 21.24,
          visualIndex: 0,
          text: 'Antes de viajar hacia nuestros antepasados, quiero comenzar honrando el orgullo que siento por ti y por mi mamá, Vicky, allá en Morelia — la ciudad de la cantera rosa, donde los doscientos cincuenta y tres arcos del acueducto y las torres de la catedral han vigilado el valle por siglos.'
        },
        {
          start: 22.26,
          dur: 19.54,
          visualIndex: 1,
          text: 'Las dos caminaron los patios históricos de la Universidad Michoacana de San Nicolás de Hidalgo, una casa de estudios cuyas raíces se remontan hasta mil quinientos cuarenta: tú, Catalina Balderas Sánchez, estudiando enfermería para sanar vidas, y tu hermana Vicky abriéndose paso en ingeniería química.'
        },
        {
          start: 42.85,
          dur: 19.43,
          visualIndex: 2,
          text: 'En los años ochenta, apenas el seis punto cinco por ciento de quienes estudiaban ingeniería química en todo México eran mujeres. Vicky obtuvo su título y su cédula profesional uno, tres, cuatro, cuatro, cuatro, tres, uno — abriendo camino con inteligencia y serenidad.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_morelia_aqueduct.jpg',
          fit: 'cover',
          pos: '50% 45%',
          kb: 'kb-pan-left',
          whoBadge: 'Morelia, Michoacán · 253 arcos de cantera rosa',
          caption: 'La ciudad luminosa donde caminaron juntas sus años de juventud y estudio.',
          secondary: {
            kind: 'photo',
            img: 'assets/place_morelia_cathedral.jpg',
            pos: '50% 40%',
            caption: 'Catedral de Morelia · corazón de Michoacán'
          }
        },
        {
          img: 'assets/place_umsnh_san_nicolas.jpg',
          fit: 'cover',
          pos: '50% 38%',
          kb: 'kb-zoom-in',
          whoBadge: 'Cata (Enfermería) y Vicky (Ing. Química) · UMSNH',
          caption: 'Universidad Michoacana de San Nicolás de Hidalgo · raíces desde 1540.',
          secondary: {
            kind: 'quote',
            eyebrow: 'DOS HERMANAS EN MORELIA',
            quote: '«Cata eligió sanar con el corazón y las manos; Vicky eligió la ciencia y la ingeniería.»',
            meta: 'Morelia, Michoacán · Década de 1980'
          }
        },
        {
          img: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          fit: 'cover',
          pos: '50% 22%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tu hermana Vicky · Ing. Química (Cédula 1344431)',
          caption: 'Apenas el 6.5% en ingeniería química eran mujeres en los años ochenta.',
          recordSrc: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PIONERA EN SU GENERACIÓN',
            quote: '«Cédula Profesional 1344431 · Titulada en Ingeniería Química por la UMSNH en 1989.»',
            meta: 'Eduviges «Vicky» Balderas Sánchez'
          }
        }
      ],
      records: [
        {
          src: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          title: 'Retrato de Eduviges «Vicky» Balderas Sánchez (1960–2018)',
          date: '20 de abril de 1960 – 1 de febrero de 2018',
          place: 'Michoacán · Ciudad Acuña · Del Rio, Texas',
          whoForCata: 'Tu hermana querida Vicky, Ingeniera Química de la UMSNH',
          queCuenta: 'Eduviges «Vicky» Balderas Sánchez obtuvo su título en Ingeniería Química por la Universidad Michoacana de San Nicolás de Hidalgo (Cédula Profesional 1344431, 1989) en una década en la que muy pocas mujeres abrían camino en esa profesión.',
          lecturaClara: 'Datos verificados de su carrera:\n• Formación: Ingeniería Química, UMSNH (Morelia, Michoacán).\n• Cédula Profesional Federal: 1344431 (1989).\n• Servicio público y liderazgo ambiental en Ciudad Acuña (1992–2010).',
          fuente: 'Registro Nacional de Profesionistas (SEP) y retrato familiar.'
        },
        {
          src: 'assets/place_morelia_aqueduct.jpg',
          title: 'Acueducto de Morelia en Cantera Rosa',
          date: 'Siglo XVIII · Patrimonio de Michoacán',
          place: 'Morelia, Michoacán',
          whoForCata: 'Escenario de tus años universitarios junto a Vicky',
          queCuenta: 'Con sus 253 arcos de cantera rosa, el Acueducto de Morelia abraza el camino histórico entre el centro de la ciudad, el Hospital Civil y las aulas nicolaitas.',
          lecturaClara: 'Símbolo de Morelia, capital de Michoacán, a pocos kilómetros de Chucándiro y del rancho El Salto donde nacieron tu papá y tus abuelos.',
          fuente: 'Fotografía histórica y arquitectónica de Morelia, Michoacán.'
        }
      ]
    },

    /* ======================== ESCENA 3 ======================== */
    {
      id: 3,
      slug: 'como-se-encontraron-vicky-y-frank',
      title: 'Cómo Se Encontraron Vicky y Frank',
      stepIndex: 0,
      stepLabel: 'TÚ Y VICKY',
      branchId: 'generacion',
      mood: 'hogar',
      era: 'Del Rio y Acuña · 1979–2010',
      kicker: 'TU HERMANA VICKY · RÍO BRAVO, 1979–2003',
      audioSrc: 'audio/escena_03.mp3',
      dur: 66.43,
      beatStarts: [0.0, 21.22, 42.38],
      beatDurs: [20.19, 20.11, 22.07],
      breadcrumbChain: ['Cata', 'Tu hermana: Vicky', 'Frank (esposo de Vicky)', 'Frank Jr. (2003)'],
      activeIndex: 1,
      beats: [
        {
          start: 0.0,
          dur: 20.19,
          visualIndex: 0,
          text: 'Qué curioso es el destino. El once de diciembre de mil novecientos setenta y nueve, un periódico allá en Rhode Island anunció que General Electric trasladaría sus plantas a México, y el veinte de febrero de mil novecientos ochenta nació Aparatos Eléctricos de Acuña, junto al Río Bravo.'
        },
        {
          start: 21.22,
          dur: 20.11,
          visualIndex: 1,
          text: 'Ese puente invisible trajo a mi papá desde Rhode Island hasta Del Rio en mayo de mil novecientos noventa, y atrajo a tu hermana desde Morelia hasta Ciudad Acuña, donde el siete de diciembre de mil novecientos noventa y dos el periódico local ya la citaba en primera plana cuidando el medio ambiente en la frontera.'
        },
        {
          start: 42.38,
          dur: 22.07,
          visualIndex: 2,
          text: 'Nueve meses después, el dieciocho de septiembre de mil novecientos noventa y tres, Vicky y Frank se casaron vestidos de blanco y con collares de flores hawaianas. Durante catorce años en General Electric, Vicky ayudó a ganar tres premios nacionales de Empresa Segura y certificaciones de Industria Limpia — y el diez de abril de dos mil tres se convirtió en mi mamá.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_del_rio_acuna_bridge.jpg',
          fit: 'cover',
          pos: '50% 45%',
          kb: 'kb-pan-right',
          svgEffect: 'route-morelia-acuna',
          whoBadge: 'Puente sobre el Río Bravo · Del Rio y Ciudad Acuña',
          caption: 'Dos caminos muy distintos — de Rhode Island y de Morelia — cruzándose junto al Río Bravo.',
          secondary: {
            kind: 'quote',
            eyebrow: 'EL PUENTE DEL DESTINO',
            quote: '«20 de febrero de 1980: nace Aparatos Eléctricos de Acuña junto al Río Bravo.»',
            meta: 'Rhode Island → Del Rio · Morelia → Acuña'
          }
        },
        {
          img: 'assets/rec_2009_coahuila_sma_ge_acuna.jpg',
          fit: 'contain',
          pos: '50% 35%',
          kb: 'kb-gentle-float',
          whoBadge: 'Registro ambiental de Vicky · GE Acuña',
          caption: '14 años en General Electric: tres premios de Empresa Segura e Industria Limpia.',
          recordSrc: 'assets/rec_2009_coahuila_sma_ge_acuna.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/place_amistad_dam.jpg',
            pos: '50% 50%',
            caption: 'Presa de la Amistad · entre Acuña y Del Rio'
          }
        },
        {
          img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg',
          fit: 'cover',
          pos: '50% 18%',
          kb: 'kb-zoom-in',
          whoBadge: 'Vicky y Frank · Boda del 18 de septiembre de 1993',
          caption: 'Vestidos de blanco y con collares de flores · 24 años de matrimonio y el nacimiento de Frank en 2003.',
          recordSrc: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_holding_baby.jpg',
            pos: '50% 24%',
            caption: 'Vicky abrazando a Frank bebé · 2003'
          }
        }
      ],
      records: [
        {
          src: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg',
          title: 'Boda de Vicky y Frank (18 de septiembre de 1993)',
          date: '18 de septiembre de 1993',
          place: 'Frontera de Del Rio y Ciudad Acuña',
          whoForCata: 'Tu hermana Vicky y tu cuñado Frank Ferreira',
          queCuenta: 'Fotografía del día de su boda, vestidos de blanco y con collares hawaianos. Diez años después, el 10 de abril de 2003, nació su hijo Frank Emanuel Ferreira.',
          lecturaClara: 'Recuerdo familiar del 18 de septiembre de 1993.\nUnión de Eduviges «Vicky» Balderas Sánchez y Francis «Frank» C. Ferreira.',
          fuente: 'Álbum fotográfico familiar de Vicky y Frank.'
        },
        {
          src: 'assets/rec_2009_coahuila_sma_ge_acuna.jpg',
          title: 'Padrón Ambiental de Coahuila · Vicky en GE Acuña (2009)',
          date: '2009 (14 años de trayectoria en GE Acuña)',
          place: 'Ciudad Acuña, Coahuila',
          whoForCata: 'Tu hermana Vicky como Representante Legal ambiental de GE Lighting Acuña',
          queCuenta: 'Registro oficial de la Secretaría de Medio Ambiente de Coahuila donde consta la responsabilidad de Eduviges Balderas en Aparatos Eléctricos de Acuña / GE Commercial Materials, planta reconocida con premios nacionales de Empresa Segura e Industria Limpia.',
          lecturaClara: 'Registro ambiental estatal (GRME-01-05-002-145-2009):\nAparatos Eléctricos de Acuña, S.A. de C.V. — Representante ambiental: Ing. Eduviges Balderas Sánchez.',
          fuente: 'Secretaría de Medio Ambiente del Estado de Coahuila.'
        }
      ]
    },

    /* ======================== ESCENA 4 ======================== */
    {
      id: 4,
      slug: 'el-rostro-de-tu-papa-1953',
      title: 'Un Regalo de 1953: El Rostro de Tu Papá',
      stepIndex: 1,
      stepLabel: 'TU PAPÁ',
      branchId: 'balderas',
      mood: 'ternura',
      era: 'Nuevo Laredo · Mayo de 1953',
      kicker: 'TU PAPÁ · NUEVO LAREDO, MAYO DE 1953',
      audioSrc: 'audio/escena_04.mp3',
      dur: 59.19,
      beatStarts: [0.0, 18.4, 39.67],
      beatDurs: [17.37, 20.22, 17.55],
      breadcrumbChain: ['Cata', 'Tu papá: José Pedro Balderas (1921 · Retrato 1953)'],
      activeIndex: 1,
      beats: [
        {
          start: 0.0,
          dur: 17.37,
          visualIndex: 0,
          text: 'Ahora sí, Cata, ponte cómoda porque empezamos a caminar hacia atrás en la historia de tu familia — un solo paso a la vez, con toda calma, para que siempre sepas exactamente de quién estamos hablando. Nuestro primer paso es hacia tu propio papá, cuando era un hombre joven.'
        },
        {
          start: 18.4,
          dur: 20.22,
          visualIndex: 1,
          text: 'Aquí está José Pedro Balderas Arteaga, nacido el tres de mayo de mil novecientos veintiuno a las cuatro de la tarde en El Salto, Michoacán. Esta fotografía y esta firma firme, escrita de su puño y letra, son del diecinueve de mayo de mil novecientos cincuenta y tres, cuando acababa de cumplir treinta y dos años.'
        },
        {
          start: 39.67,
          dur: 17.55,
          visualIndex: 2,
          text: 'Apenas cinco días antes había tramitado su solicitud de bracero en Guadalajara, y ya vivía en la frontera, en la calle Simón Bolívar número novecientos veintiséis en Nuevo Laredo, trabajando con el esfuerzo silencioso que le dio alas a toda tu familia.'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1921_jose_pedro_balderas_arteaga_birth.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Acta de nacimiento de tu papá · 3 de mayo de 1921',
          caption: 'José Pedro Balderas Arteaga nació a las cuatro de la tarde en El Salto, Chucándiro.',
          recordSrc: 'assets/rec_1921_jose_pedro_balderas_arteaga_birth.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PRIMER PASO HACIA ATRÁS',
            quote: '«Nacido el 3 de mayo de 1921 a las cuatro de la tarde en el Rancho de El Salto, Michoacán.»',
            meta: 'Acta civil #78 · Chucándiro, Michoacán'
          }
        },
        {
          img: 'assets/portrait_1953_Pedro_Balderas_Arteaga_Laredo_Card.jpg',
          fit: 'focus-pedro',
          pos: '74% 48%',
          kb: 'kb-none',
          svgEffect: 'signature-halo-pedro',
          whoBadge: 'Tu papá Pedro a los 32 años · 19 de mayo de 1953',
          caption: 'Su rostro joven y su firma original de puño y letra: «Pedro Balderas». Toca para ver la tarjeta completa.',
          recordSrc: 'assets/portrait_1953_Pedro_Balderas_Arteaga_Laredo_Card.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'DE SU PUÑO Y LETRA · 1953',
            quote: '«Pedro Balderas · 19 de mayo de 1953 · Calle Simón Bolívar #926, Nuevo Laredo.»',
            meta: 'Tarjeta fronteriza #589497 · 32 años de edad'
          }
        },
        {
          img: 'assets/rec_1952_pedro_bracero_guadalajara_card.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Solicitud de tu papá en Guadalajara · 14 de mayo de 1953',
          caption: 'Cinco días antes de su retrato en Laredo, tramitó su permiso de trabajo para sacar adelante a los suyos.',
          recordSrc: 'assets/rec_1952_pedro_bracero_guadalajara_card.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/portrait_1953_Pedro_Balderas_Arteaga_Laredo_Card.jpg',
            pos: '64% 44%',
            caption: 'Tu papá Pedro · mayo de 1953'
          }
        }
      ],
      records: [
        {
          src: 'assets/portrait_1953_Pedro_Balderas_Arteaga_Laredo_Card.jpg',
          title: 'Retrato y Firma de Tu Papá, Pedro Balderas Arteaga (1953)',
          date: '19 de mayo de 1953',
          place: 'Nuevo Laredo, Tamaulipas / Laredo, Texas',
          whoForCata: 'Tu papá: José Pedro Balderas Arteaga (a los 32 años de edad)',
          queCuenta: 'Tarjeta de cruce fronterizo número 589497 emitida el 19 de mayo de 1953. Conserva el retrato fotográfico de tu papá recién cumplidos los 32 años, su domicilio en Calle Simón Bolívar #926, su fecha y lugar de nacimiento (3 de mayo de 1921 en Chucándiro, Michoacán) y su firma autógrafa «Pedro Balderas».',
          lecturaClara: 'Anverso de la tarjeta:\n• Nombre: BALDERAS Arteaga, Pedro\n• Domicilio: Bolívar No. 926, Nuevo Laredo, México\n• Nacimiento: 3 de mayo de 1921, Chucándiro, Michoacán, México\n• Estado civil: Casado · Ocupación: Comerciante\n\nReverso de la tarjeta:\n• Fotografía original de Pedro Balderas (32 años)\n• Firma manuscrita: «Pedro Balderas»\n• Sello consular: 19 de mayo de 1953 · Tarjeta #589497',
          fuente: 'Registro de cruce fronterizo de Laredo, Texas · 19 de mayo de 1953.'
        },
        {
          src: 'assets/rec_1921_jose_pedro_balderas_arteaga_birth.jpg',
          title: 'Acta de Nacimiento de José Pedro Balderas Arteaga (1921)',
          date: '3 de mayo de 1921 (4:00 p.m.)',
          place: 'Rancho de El Salto, Chucándiro, Michoacán',
          whoForCata: 'Tu papá Pedro, registrado por tu abuelo Francisco Balderas',
          queCuenta: 'Acta civil número 78 del municipio de Chucándiro que asienta el nacimiento de tu papá, José Pedro Balderas Arteaga, el 3 de mayo de 1921 a las cuatro de la tarde en el Rancho de El Salto, hijo de Francisco Balderas y Martina Arteaga.',
          lecturaClara: 'Acta #78 · Registro Civil de Chucándiro, Michoacán:\nNació en el Rancho de El Salto el día tres de mayo de mil novecientos veintiuno, a las cuatro de la tarde, un niño a quien se puso por nombre José Pedro Balderas, hijo legítimo de Francisco Balderas y de Martina Arteaga.',
          fuente: 'Registro Civil de Chucándiro, Michoacán · Acta #78 de 1921.'
        },
        {
          src: 'assets/rec_1952_pedro_bracero_guadalajara_card.jpg',
          title: 'Tarjeta de Trámite en Guadalajara de Pedro Balderas (1953)',
          date: '14 de mayo de 1953',
          place: 'Guadalajara, Jalisco / Nuevo Laredo',
          whoForCata: 'Tu papá Pedro trabajando incansablemente por su familia',
          queCuenta: 'Registro migratorio fechado el 14 de mayo de 1953 en Guadalajara, apenas cinco días antes de que le tomaran su retrato en Laredo.',
          lecturaClara: 'Solicitud de trabajador temporal (Bracero) a nombre de Pedro Balderas Arteaga, fechada el 14 de mayo de 1953 en Guadalajara, Jalisco.',
          fuente: 'Registros históricos de cruce fronterizo, mayo de 1953.'
        }
      ]
    },

    /* ======================== ESCENA 5 ======================== */
    {
      id: 5,
      slug: 'bolivar-926-y-el-camino-a-acuna',
      title: 'Bolívar 926 y el Camino a Ciudad Acuña',
      stepIndex: 1,
      stepLabel: 'TU PAPÁ',
      branchId: 'balderas',
      mood: 'horizonte',
      era: 'Nuevo Laredo y Acuña · 1951–1954',
      kicker: 'TU PAPÁ Y SUS HERMANOS · NUEVO LAREDO, 1951–1954',
      audioSrc: 'audio/escena_05.mp3',
      dur: 57.0,
      beatStarts: [0.0, 21.09, 35.23],
      beatDurs: [20.06, 13.09, 19.8],
      breadcrumbChain: ['Cata', 'Tu papá: Pedro (1921)', 'Bolívar #926 y Ciudad Acuña (1951–1954)'],
      activeIndex: 2,
      beats: [
        {
          start: 0.0,
          dur: 20.06,
          visualIndex: 0,
          text: 'Seguimos con tu papá Pedro en aquella casa de la calle Simón Bolívar novecientos veintiséis, en Nuevo Laredo. Entre mil novecientos cincuenta y uno y mil novecientos cincuenta y cuatro, bajo ese mismo techo convivieron varios de sus hermanos, sus cuñadas y sus pequeños sobrinos, muy cerca del Río Bravo.'
        },
        {
          start: 21.09,
          dur: 13.09,
          visualIndex: 1,
          text: 'Era una familia unida ayudándose mutuamente para salir adelante en la frontera, ligada a un comercio cercano llamado Oaxaca Curios, a pocas cuadras del puente internacional.'
        },
        {
          start: 35.23,
          dur: 19.8,
          visualIndex: 2,
          text: 'Pero a finales de junio de mil novecientos cincuenta y cuatro llegó el huracán Alice y el Río Bravo creció diecinueve metros, inundando el centro de Nuevo Laredo. Después de aquella creciente histórica, tu papá y sus hermanos miraron río arriba y sembraron una nueva historia en Ciudad Acuña.'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1952_josefina_sanjuan_bolivar926_card.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Calle Simón Bolívar #926 · Nuevo Laredo, 1952',
          caption: 'El hogar fronterizo donde se reunieron tu papá Pedro, sus hermanos y sus cuñadas.',
          recordSrc: 'assets/rec_1952_josefina_sanjuan_bolivar926_card.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1952_oliva_aguilar_portrait_card.jpg',
            pos: '50% 50%',
            caption: 'Tu tía política Oliva Aguilar (esposa de tío Ismael) · 1952'
          }
        },
        {
          img: 'assets/rec_1952_elvia_balderas_sanjuan_card.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tus primos pequeños en Bolívar #926 · 1952',
          caption: 'Elvia y Daniel, hijos de tus tíos Jesús Jaime e Ismael, creciendo juntos cerca del puente.',
          recordSrc: 'assets/rec_1952_elvia_balderas_sanjuan_card.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1952_daniel_balderas_aguilar_card.jpg',
            pos: '50% 50%',
            caption: 'Tarjeta infantil de tu primo Daniel Balderas Aguilar · 1952'
          }
        },
        {
          img: 'assets/place_amistad_dam.jpg',
          fit: 'cover',
          pos: '50% 45%',
          kb: 'kb-pan-left',
          whoBadge: 'Río arriba hacia Ciudad Acuña · Después de 1954',
          caption: 'Tras la creciente del Río Bravo en junio de 1954, la familia echó raíces nuevas en Ciudad Acuña.',
          secondary: {
            kind: 'quote',
            eyebrow: 'NUEVO HOGAR EN COAHUILA',
            quote: '«Después de la creciente de junio de 1954, miraron río arriba y comenzaron una nueva etapa en Ciudad Acuña.»',
            meta: 'Nuevo Laredo → Ciudad Acuña, Coahuila'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1952_josefina_sanjuan_bolivar926_card.jpg',
          title: 'Tarjeta de Josefina San Juan en Bolívar #926 (1952)',
          date: '1952',
          place: 'Calle Simón Bolívar #926, Nuevo Laredo, Tamaulipas',
          whoForCata: 'Tu tía política Josefina San Juan (esposa de tu tío Jesús Jaime Balderas)',
          queCuenta: 'Confirma que la familia extensa de los hermanos Balderas Arteaga vivía reunida bajo el mismo techo de la calle Simón Bolívar #926 en Nuevo Laredo, apoyándose en la frontera.',
          lecturaClara: 'Domicilio compartido registrado: Calle Simón Bolívar #926, Nuevo Laredo, Tamaulipas (1951–1954).',
          fuente: 'Tarjetas de cruce fronterizo de Laredo, Texas (1952).'
        },
        {
          src: 'assets/rec_1952_oliva_aguilar_portrait_card.jpg',
          title: 'Retrato de María Oliva Aguilar Gaona (1952)',
          date: '1952',
          place: 'Nuevo Laredo, Tamaulipas',
          whoForCata: 'Tu tía política Oliva Aguilar (esposa de tu tío Ismael Balderas)',
          queCuenta: 'Tarjeta con retrato de María Oliva Aguilar Gaona, nacida en Chucándiro en 1928 y casada en 1949 con tu tío Ismael Balderas Arteaga, también registrada en Bolívar #926.',
          lecturaClara: 'María Oliva Aguilar de Balderas · Originaria de Chucándiro, Michoacán · Domicilio en Simón Bolívar #926, Nuevo Laredo.',
          fuente: 'Tarjetas de cruce fronterizo de Laredo, Texas (1952).'
        },
        {
          src: 'assets/rec_1952_elvia_balderas_sanjuan_card.jpg',
          title: 'Tarjeta de tu prima Elvia Balderas San Juan (1952)',
          date: '1952 (nacida el 9 de junio de 1952)',
          place: 'Nuevo Laredo, Tamaulipas',
          whoForCata: 'Tu prima hermana Elvia Balderas San Juan (hija de tu tío Jesús Jaime)',
          queCuenta: 'Registra a la pequeña Elvia Balderas San Juan, nacida el 9 de junio de 1952 en Nuevo Laredo, compartiendo el mismo hogar familiar en la calle Bolívar.',
          lecturaClara: 'Elvia Balderas San Juan · Nacida en Nuevo Laredo el 9 de junio de 1952 · Hija de Jesús Jaime Balderas y Josefina San Juan.',
          fuente: 'Tarjetas de cruce fronterizo de Laredo, Texas (1952).'
        }
      ]
    },

    /* ======================== ESCENA 6 ======================== */
    {
      id: 6,
      slug: 'tus-abuelos-en-el-salto',
      title: 'Tus Abuelos en El Salto: Francisco y Martina',
      stepIndex: 2,
      stepLabel: 'TUS ABUELOS',
      branchId: 'balderas',
      mood: 'horizonte',
      era: 'El Salto, Chucándiro · 1891–1961',
      kicker: 'TUS ABUELOS PATERNOS · EL SALTO, CHUCÁNDIRO',
      audioSrc: 'audio/escena_06.mp3',
      dur: 63.27,
      beatStarts: [0.0, 22.58, 42.54],
      beatDurs: [21.55, 18.91, 18.76],
      breadcrumbChain: ['Cata', 'Tu papá: Pedro (1921)', 'Tus abuelos: Francisco (1891) y Martina (1894)'],
      activeIndex: 2,
      beats: [
        {
          start: 0.0,
          dur: 21.55,
          visualIndex: 0,
          text: 'Ya conocimos a tu papá, Pedro, de joven en Nuevo Laredo. Ahora damos un solo paso atrás: a conocer a los papás de tu papá — es decir, a tus abuelos paternos — allá arriba, entre pinos y encinos a más de dos mil metros de altura, en el rancho de El Salto, municipio de Chucándiro, Michoacán.'
        },
        {
          start: 22.58,
          dur: 18.91,
          visualIndex: 1,
          text: 'Tu abuelo Francisco Balderas Toledo, nacido el diecinueve de noviembre de mil ochocientos noventa y uno, se casó a finales de mil novecientos once en la parroquia de San Nicolás Tolentino con tu abuela Martina Arteaga Escutia, nacida el seis de noviembre de mil ochocientos noventa y cuatro.'
        },
        {
          start: 42.54,
          dur: 18.76,
          visualIndex: 2,
          text: 'Juntos criaron diez hijos en esa tierra montañosa — tu papá Pedro y sus nueve hermanos y hermanas — atravesando tiempos difíciles con enorme entereza. Desde ese solo rancho en El Salto, las ramas de tus tíos se extendieron hasta Ciudad Acuña, Morelia, Chicago y Fresno, California.'
        }
      ],
      visuals: [
        {
          img: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-zoom-in',
          whoBadge: 'Mapa antiguo · Hacienda de Chucándiro y El Salto',
          caption: 'A más de dos mil metros de altura entre pinos y encinos: el rancho de tus abuelos.',
          recordSrc: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'LOS PAPÁS DE TU PAPÁ',
            quote: '«Rancho de El Salto, Chucándiro: la tierra alta donde nació tu papá y crecieron sus nueve hermanos.»',
            meta: 'Michoacán · 1891–1961'
          }
        },
        {
          img: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg',
          fit: 'contain',
          pos: '50% 45%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tus abuelos Francisco y Martina · Boda de 1911',
          caption: 'Información matrimonial en la parroquia de San Nicolás Tolentino, Chucándiro (noviembre–diciembre de 1911).',
          recordSrc: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1891_francisco_balderas_toledo_baptism.jpg',
            pos: '50% 40%',
            caption: 'Bautismo de tu abuelo Francisco · 1891'
          }
        },
        {
          img: 'assets/rec_1930_census_el_salto_children.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Censo de El Salto · 15 de mayo de 1930',
          caption: 'Tu papá Pedro aparece aquí con 9 años junto a su mamá Martina y sus hermanos en El Salto.',
          recordSrc: 'assets/rec_1930_census_el_salto_children.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1930_census_el_salto_martina_sebastian.jpg',
            pos: '50% 50%',
            caption: 'Página hermana del Censo de 1930 · Martina y Sebastián'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg',
          title: 'Diligencias Matrimoniales de tus Abuelos Francisco y Martina (1911)',
          date: '11 de noviembre – 2 de diciembre de 1911',
          place: 'Parroquia de San Nicolás Tolentino, Chucándiro, Michoacán',
          whoForCata: 'Tus abuelos paternos: Francisco Balderas Toledo (20 años) y Martina Arteaga Escutia (17 años)',
          queCuenta: 'Expediente eclesiástico del matrimonio de tus abuelos paternos en Chucándiro. En él constan sus edades exactas, sus padres y su residencia en El Salto.',
          lecturaClara: 'Parroquia de San Nicolás Tolentino, Chucándiro (1911):\nFrancisco Balderas Toledo (nacido el 19 de noviembre de 1891 en El Salto) y Martina Arteaga Escutia (nacida el 6 de noviembre de 1894), casados por la Iglesia el 2 de diciembre de 1911.',
          fuente: 'Archivo Parroquial de San Nicolás Tolentino, Chucándiro, Michoacán (1911).'
        },
        {
          src: 'assets/rec_1930_census_el_salto_children.jpg',
          title: 'Censo Nacional de 1930 · Hogar de tus Abuelos en El Salto',
          date: '15 de mayo de 1930',
          place: 'Rancho de El Salto, Chucándiro, Michoacán',
          whoForCata: 'Tu abuela Martina, tu papá Pedro (9 años) y tus tíos de niños',
          queCuenta: 'Fotografía en papel de cómo vivía la familia en El Salto en mayo de 1930: tu abuela Martina con sus hijos, incluido tu papá Pedro a los 9 años, Carolina (6), Juan (2) e Ismael (7 meses).',
          lecturaClara: 'Censo General de Población · 15 de mayo de 1930 · El Salto, Chucándiro:\nRegistra juntos en el hogar familiar a Martina Arteaga y a sus hijos Sebastián, Pedro (9 años), Carolina (6 años), Juan (2 años) e Ismael (7 meses).',
          fuente: 'Censo Nacional de Población de México, 1930 · El Salto, Michoacán.'
        },
        {
          src: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg',
          title: 'Mapa Histórico de la Hacienda de Chucándiro y El Salto',
          date: 'Siglo XIX (1839)',
          place: 'Chucándiro, Michoacán',
          whoForCata: 'El paisaje histórico donde vivieron cinco generaciones de tu familia',
          queCuenta: 'Plano antiguo que muestra la ubicación serrana de la Hacienda de Chucándiro y sus ranchos aledaños, entre ellos El Salto, mirando hacia el valle y el Lago de Cuitzeo.',
          lecturaClara: 'Mapa histórico de las tierras de Chucándiro y El Salto en la sierra michoacana.',
          fuente: 'Cartografía histórica de Michoacán, siglo XIX.'
        }
      ]
    },

    /* ======================== ESCENA 7 ======================== */
    {
      id: 7,
      slug: 'la-rama-de-tu-abuela-martina',
      title: 'La Rama de Tu Abuela Martina: Los Arteaga',
      stepIndex: 2,
      stepLabel: 'TUS ABUELOS',
      branchId: 'arteaga',
      mood: 'ternura',
      era: 'Chucándiro y Huaniqueo · 1740s–1917',
      kicker: 'RAMA ARTEAGA · LA FAMILIA DE TU ABUELA MARTINA',
      audioSrc: 'audio/escena_07.mp3',
      dur: 58.52,
      beatStarts: [0.0, 16.18, 36.4],
      beatDurs: [15.15, 19.17, 20.14],
      breadcrumbChain: ['Cata', 'Tu papá: Pedro', 'Tu abuela: Martina Arteaga (1894)', 'Sus padres: Félix Arteaga y María Jesús Escutia'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 15.15,
          visualIndex: 0,
          text: 'Antes de seguir hacia atrás por el apellido Balderas, hagamos una pausa breve y muy clara en la familia de tu abuela Martina Arteaga Escutia — la mamá de tu papá Pedro — para que también honremos su propia historia sin confundir las ramas.'
        },
        {
          start: 16.18,
          dur: 19.17,
          visualIndex: 1,
          text: 'Los papás de tu abuela Martina — es decir, tus bisabuelos por el lado Arteaga — se llamaban Félix Arteaga Amezcua y María Jesús Escutia Guillén. Se casaron en mil ochocientos noventa y dos entre Huaniqueo y Chucándiro, y vivieron también en el rancho de El Salto.'
        },
        {
          start: 36.4,
          dur: 20.14,
          visualIndex: 2,
          text: 'Las raíces michoacanas de los Arteaga se rastrean con documentos hasta mediados del siglo dieciocho en esa misma sierra. Y el apellido Arteaga, de origen vasco, guarda un significado precioso que parece describir El Salto: significa "el lugar de las encinas".'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1894_martina_arteaga_baptism.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tu abuela Martina Arteaga · Bautismo de 1894',
          caption: 'La mamá de tu papá Pedro, nacida el 6 de noviembre de 1894 en Chucándiro.',
          recordSrc: 'assets/rec_1894_martina_arteaga_baptism.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PAUSA EN LA RAMA ARTEAGA',
            quote: '«Hacemos una pausa verde encino para honrar la sangre de tu abuela Martina sin perder el hilo.»',
            meta: 'Rama materna de tu papá Pedro'
          }
        },
        {
          img: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Los papás de tu abuela Martina · Boda de 1892',
          caption: 'Félix Arteaga Amezcua y María Jesús Escutia Guillén, casados en 1892 entre Huaniqueo y Chucándiro.',
          recordSrc: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'TUS BISABUELOS ARTEAGA',
            quote: '«Félix Arteaga Amezcua (1873–1917) y María Jesús Escutia Guillén · vecinos de El Salto.»',
            meta: 'Huaniqueo y Chucándiro · 1892'
          }
        },
        {
          img: 'assets/place_gautegiz_arteaga_basque.jpg',
          fit: 'cover',
          pos: '50% 44%',
          kb: 'kb-zoom-in',
          whoBadge: 'Arteaga · "El lugar de las encinas"',
          caption: 'Un antiguo apellido de origen vasco cuyo significado describe los bosques de encinos de El Salto.',
          secondary: {
            kind: 'quote',
            eyebrow: 'SIGNIFICADO DEL APELLIDO',
            quote: '«En euskera, Arteaga significa literalmente "el lugar de las encinas" — el mismo árbol de El Salto.»',
            meta: 'Raíces en Michoacán desde la década de 1740'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1894_martina_arteaga_baptism.jpg',
          title: 'Bautismo de tu Abuela Martina Arteaga Escutia (1894)',
          date: 'Noviembre de 1894 (nacida el 6 de noviembre de 1894)',
          place: 'Parroquia de San Nicolás Tolentino, Chucándiro, Michoacán',
          whoForCata: 'Tu abuela paterna Martina Arteaga Escutia',
          queCuenta: 'Asiento bautismal de tu abuela Martina, madre de tu papá Pedro y de tus nueve tíos, hija de Félix Arteaga y María Jesús Escutia.',
          lecturaClara: 'Parroquia de Chucándiro, noviembre de 1894:\nBautismo de Martina Arteaga Escutia, nacida el 6 de noviembre de 1894, hija legítima de José Félix Arteaga Amezcua y María Jesús Escutia Guillén.',
          fuente: 'Archivo Parroquial de San Nicolás Tolentino, Chucándiro (1894).'
        },
        {
          src: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg',
          title: 'Matrimonio de Félix Arteaga y María Jesús Escutia (1892)',
          date: '25 de agosto de 1892 (civil) · 26 de noviembre de 1892 (iglesia)',
          place: 'Huaniqueo y Chucándiro, Michoacán',
          whoForCata: 'Tus bisabuelos (papás de tu abuela Martina)',
          queCuenta: 'Acta del matrimonio de José Félix Arteaga Amezcua y María Jesús Escutia Guillén, uniendo dos antiguas familias de Huaniqueo y Chucándiro.',
          lecturaClara: 'Registro matrimonial de 1892 entre José Félix Arteaga (hijo de Esteban Arteaga y Serapia Amezcua) y María Jesús Escutia (hija de Juan Escutia y Prisciliana Guillén).',
          fuente: 'Registros civiles y parroquiales de Huaniqueo y Chucándiro (1892).'
        }
      ]
    },

    /* ======================== ESCENA 8 ======================== */
    {
      id: 8,
      slug: 'padres-de-abuelo-francisco-y-arbol-1888',
      title: 'Los Padres de Tu Abuelo Francisco y el Árbol de 1888',
      stepIndex: 2,
      stepLabel: 'TUS ABUELOS',
      branchId: 'balderas',
      mood: 'ternura',
      era: 'Chucándiro · 1888–1892',
      kicker: 'TUS BISABUELOS · CHUCÁNDIRO, 1888',
      audioSrc: 'audio/escena_08.mp3',
      dur: 73.64,
      beatStarts: [0.0, 17.2, 52.39],
      beatDurs: [16.17, 34.14, 19.28],
      breadcrumbChain: ['Cata', 'Tu papá: Pedro', 'Tu abuelo: Francisco (1891)', 'Tus bisabuelos: Pedro Balderas (1868) y María de Jesús Toledo'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 16.17,
          visualIndex: 0,
          text: 'Ahora volvemos con tu abuelo Francisco Balderas Toledo — el papá de tu papá — y damos un solo paso atrás: a conocer a los padres de tu abuelo Francisco, es decir, a tus bisabuelos Pedro Balderas González y María de Jesús Toledo Guzmán.'
        },
        {
          start: 17.2,
          dur: 34.14,
          visualIndex: 1,
          text: 'Cuando se casaron el veintitrés de julio de mil ochocientos ochenta y ocho en Chucándiro, el sacerdote abrió el libro parroquial y dibujó a mano, con pluma y tinta, el árbol genealógico de la familia de página a página. Dos años después, quien firmó como juez civil fue un pariente suyo llamado Ascención Balderas — el mismo hombre que en octubre de mil ochocientos noventa y dos midió una línea de doce mil metros a través de la Hacienda de Chucándiro, noventa y siete años antes de que Vicky se titulara ingeniera.'
        },
        {
          start: 52.39,
          dur: 19.28,
          visualIndex: 2,
          text: 'Quédate con los nombres de esta pareja de mil ochocientos ochenta y ocho, Cata, porque desde aquí se abren dos caminos fascinantes: primero vamos a seguir el apellido Balderas de tu bisabuelo Pedro, y después nos espera la sorpresa más grande de todas por el lado de tu bisabuela María de Jesús Toledo.'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1888_pedro_maria_jesus_toledo_marriage.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tus bisabuelos Pedro y María de Jesús · Boda 1888',
          caption: 'Los papás de tu abuelo Francisco, casados el 23 de julio de 1888 en Chucándiro.',
          recordSrc: 'assets/rec_1888_pedro_maria_jesus_toledo_marriage.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'LOS PADRES DE TU ABUELO FRANCISCO',
            quote: '«Pedro Balderas González (1868–1898) y María de Jesús Toledo Guzmán (Rancho de Marijo).»',
            meta: 'Chucándiro · 23 de julio de 1888'
          }
        },
        {
          img: 'assets/rec_1888_chucandiro_arbol_genealogico.jpg',
          fit: 'contain',
          pos: '50% 55%',
          kb: 'kb-zoom-in',
          svgEffect: 'tree-1888',
          whoBadge: 'Árbol genealógico dibujado a mano · Junio de 1888',
          caption: 'El párroco Jesús Corona trazó a pluma y tinta las ramas de tus bisabuelos en Chucándiro.',
          recordSrc: 'assets/rec_1888_chucandiro_arbol_genealogico.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg',
            pos: '50% 45%',
            caption: 'Ascención Balderas firmando como Juez Civil en 1890'
          }
        },
        {
          img: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Dos caminos desde 1888 · Balderas y Toledo',
          caption: 'Primero seguiremos a tu bisabuelo Pedro (Balderas), y luego la gran sorpresa de María de Jesús (Toledo).',
          recordSrc: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'DOS CAMINOS CLAROS',
            quote: '«1° Camino Terracota: el apellido Balderas. 2° Camino Azul Talavera: la sorpresa del Lago de Cuitzeo.»',
            meta: 'Guía clara desde 1888'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1888_chucandiro_arbol_genealogico.jpg',
          title: 'Árbol Genealógico Dibujado a Mano en Chucándiro (1888)',
          date: '23 de junio de 1888',
          place: 'Parroquia de Chucándiro, Michoacán',
          whoForCata: 'Tus bisabuelos Pedro Balderas González y María de Jesús Toledo Guzmán',
          queCuenta: 'Antes de la boda de tus bisabuelos, el párroco Jesús Corona dibujó a pluma y tinta este hermoso «Árbol genealógico de consanguinidad» que confirma en un solo folio cuatro generaciones de tus antepasados.',
          lecturaClara: 'En la parte inferior derecha se lee con caligrafía elegante:\n«Árbol genealógico de consanguinidad»\nAntonio Ruiz — María Ruiz\nMariano Ruiz — Severiano Toledo\nJacoba González — Ma. de Jesús Toledo\nPedro Balderas\n«Chucándiro, Junio 23 de 1888.»',
          fuente: 'Archivo Parroquial de Chucándiro · Diligencias matrimoniales de 1888.'
        },
        {
          src: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg',
          title: 'Acta Firmada por el Juez y Agrimensor Ascención Balderas (1890)',
          date: 'Marzo de 1890',
          place: 'Registro Civil de Chucándiro, Michoacán',
          whoForCata: 'Tu tío tatarabuelo Ascención Balderas Tovar (hermano de tu tatarabuelo Víctor)',
          queCuenta: 'Ascención Balderas actuó como Juez del Registro Civil de Chucándiro en 1890 y, en octubre de 1892, sirvió como perito agrimensor oficial midiendo 12,000 metros en el plano topográfico de la Hacienda de Chucándiro — casi un siglo antes de la ingeniería de Vicky.',
          lecturaClara: 'Acta civil de 1890 en Chucándiro firmada por Ascención Balderas como juez civil al registrar el nacimiento de su sobrino nieto Pedro Balderas Toledo (hermano mayor de tu abuelo Francisco).',
          fuente: 'Registro Civil de Chucándiro (1890) y tesis histórica de la UMSNH (2010).'
        }
      ]
    },

    /* ======================== ESCENA 9 ======================== */
    {
      id: 9,
      slug: 'cruzando-a-teremendo',
      title: 'Cruzando a Teremendo: Víctor y Don Julio',
      stepIndex: 3,
      stepLabel: 'MICHOACÁN ANTIGUO',
      branchId: 'balderas',
      mood: 'horizonte',
      era: 'Teremendo, Michoacán · 1812–1864',
      kicker: 'RAMA BALDERAS · TEREMENDO, MICHOACÁN',
      audioSrc: 'audio/escena_09.mp3',
      dur: 58.62,
      beatStarts: [0.0, 19.68, 39.59],
      beatDurs: [18.65, 18.86, 17.06],
      breadcrumbChain: ['Cata', 'Tu bisabuelo: Pedro Balderas (1868)', 'Su padre: Víctor Balderas (1844)', 'Su abuelo: Don Julio Valderas'],
      activeIndex: 2,
      beats: [
        {
          start: 0.0,
          dur: 18.65,
          visualIndex: 0,
          text: 'Seguimos primero el camino del apellido Balderas — el lado de tu bisabuelo Pedro Balderas González. Para encontrar a su papá, cruzamos apenas ocho kilómetros por la loma volcánica desde El Salto hasta La Alberca de Teremendo, un lago verde esmeralda dentro de un cráter antiguo.'
        },
        {
          start: 19.68,
          dur: 18.86,
          visualIndex: 1,
          text: 'En la parroquia de Teremendo fue bautizado el veinte de octubre de mil ochocientos cuarenta y cuatro el padre de tu bisabuelo: Víctor Balderas. Cuando Víctor se casó en mil ochocientos sesenta y tres, estampó su propia firma en el libro con una escritura entrañable: "Bitor Balderas".'
        },
        {
          start: 39.59,
          dur: 17.06,
          visualIndex: 2,
          text: 'Y un paso detrás de Víctor está su papá — el abuelo de tu bisabuelo — a quien los libros antiguos llaman con respeto Don Julio Valderas, casado en Teremendo en mil ochocientos treinta y seis y sepultado allí mismo en mil ochocientos sesenta y dos.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_alberca_teremendo.jpg',
          fit: 'cover',
          pos: '50% 48%',
          kb: 'kb-zoom-in',
          whoBadge: 'La Alberca de Teremendo · A 8 km de El Salto',
          caption: 'Un lago verde esmeralda dentro de un cráter volcánico: la tierra de tu tatarabuelo Víctor.',
          secondary: {
            kind: 'quote',
            eyebrow: 'CRUZANDO LA LOMA',
            quote: '«Apenas ocho kilómetros separan El Salto de Teremendo — un solo paso por la sierra.»',
            meta: 'Teremendo de los Reyes, Michoacán'
          }
        },
        {
          img: 'assets/rec_1844_victor_valderas_teremendo_baptism.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Tu tatarabuelo Víctor Balderas · Bautismo de 1844',
          caption: 'Bautizado el 20 de octubre de 1844 en Teremendo; firmaba con letra entrañable «Bitor Balderas».',
          recordSrc: 'assets/rec_1844_victor_valderas_teremendo_baptism.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1863_victor_jacoba_dispensation_tree.jpg',
            pos: '50% 50%',
            caption: 'Diligencias matrimoniales de Víctor y Jacoba · 1863'
          }
        },
        {
          img: 'assets/rec_1836_julio_valderas_tovar_marriage.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'El papá de Víctor: Don Julio Valderas · Boda de 1836',
          caption: 'Casado con María Francisca Tovar en Teremendo el 16 de abril de 1836.',
          recordSrc: 'assets/rec_1836_julio_valderas_tovar_marriage.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'DON JULIO VALDERAS',
            quote: '«Padre de cinco hijos varones en Teremendo, entre ellos tu tatarabuelo Víctor y el agrimensor Ascención.»',
            meta: 'Teremendo, Michoacán · 1836–1862'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1844_victor_valderas_teremendo_baptism.jpg',
          title: 'Bautismo de tu Tatarabuelo Víctor Balderas (1844)',
          date: '20 de octubre de 1844',
          place: 'Parroquia de Teremendo, Michoacán',
          whoForCata: 'Tu tatarabuelo: José Víctor Feliciano Valderas (Balderas) Tovar',
          queCuenta: 'Registra el bautismo de Víctor Balderas, nacido en el Rancho de Araceo, hijo de Don Julio Valderas y María Francisca Tovar. En 1863 se casó con María Jacoba González y años después se establecieron en El Salto.',
          lecturaClara: 'Teremendo, 20 de octubre de 1844:\nBautismo solemne de José Víctor Feliciano, hijo legítimo de Don Julio Valderas y María Francisca Tovar, vecinos del Rancho de Araceo.',
          fuente: 'Archivo Parroquial de Teremendo de los Reyes, Michoacán (1844).'
        },
        {
          src: 'assets/rec_1836_julio_valderas_tovar_marriage.jpg',
          title: 'Matrimonio de Don Julio Valderas y Francisca Tovar (1836)',
          date: '16 de abril de 1836',
          place: 'Parroquia de Teremendo, Michoacán',
          whoForCata: 'Tus cuartos abuelos (el padre de tu tatarabuelo Víctor)',
          queCuenta: 'Acta matrimonial de Don Julio Valderas Oregel y María Francisca Tovar López en Teremendo — padres de tu tatarabuelo Víctor y de Ascención Balderas.',
          lecturaClara: 'Teremendo, 16 de abril de 1836:\nMatrimonio de Julio Valderas (hijo de José Luis Valderas y Margarita Oregel) con María Francisca Tovar.',
          fuente: 'Archivo Parroquial de Teremendo de los Reyes, Michoacán (1836).'
        }
      ]
    },

    /* ======================== ESCENA 10 ======================== */
    {
      id: 10,
      slug: 'periban-y-la-verdadera-historia-de-espana',
      title: 'Peribán y la Verdadera Historia de España',
      stepIndex: 3,
      stepLabel: 'MICHOACÁN ANTIGUO',
      branchId: 'balderas',
      mood: 'horizonte',
      era: 'Peribán y Araceo · 1757–1815',
      kicker: 'RAMA BALDERAS · PERIBÁN Y ESPAÑA, ~1779',
      audioSrc: 'audio/escena_10.mp3',
      dur: 66.4,
      beatStarts: [0.0, 18.84, 40.71],
      beatDurs: [17.82, 20.82, 23.72],
      breadcrumbChain: ['Cata', 'Víctor Balderas (1844)', 'Don Julio Valderas', 'Su padre: José Luis Balderas (~1779 · Peribán)'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 17.82,
          visualIndex: 0,
          text: 'Damos un paso más atrás por esta misma rama Balderas: del padre de Víctor, Don Julio Valderas, llegamos a su propio padre — José Luis Balderas, nacido alrededor de mil setecientos setenta y nueve, hijo de José Francisco Balderas y María Dolores Rosales.'
        },
        {
          start: 18.84,
          dur: 20.82,
          visualIndex: 1,
          text: 'En mil ochocientos catorce, ante el sacerdote de Teremendo, José Luis Balderas declaró bajo juramento de dónde venía su familia. Dijo exactamente estas palabras: que era "español originario de Peribán y vecino de Araceo" — llevando el rastro del apellido Balderas hasta Peribán, en las faldas del Pico de Tancítaro.'
        },
        {
          start: 40.71,
          dur: 23.72,
          visualIndex: 2,
          text: '¿Te acuerdas de aquella vieja historia familiar que contaba que los Balderas venían de España? Los libros antiguos conservan su eco verdadero: generación tras generación fueron inscritos como españoles, llevando el nombre de la antigua villa amurallada de Valderas, en León, España — un apellido que en tierras de Michoacán se fue suavizando hasta convertirse en Balderas.'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1803_jose_luis_valderas_teremendo.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'El papá de Don Julio: José Luis Balderas · 1803',
          caption: 'Nacido hacia 1779, hijo de José Francisco Balderas y María Dolores Rosales.',
          recordSrc: 'assets/rec_1803_jose_luis_valderas_teremendo.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'SIGLO XVIII EN MICHOACÁN',
            quote: '«José Luis Balderas (~1779), hijo de José Francisco Balderas y María Dolores Rosales.»',
            meta: 'Quintos y sextos abuelos por línea Balderas'
          }
        },
        {
          img: 'assets/rec_1815_jose_luis_balderas_oregel_teremendo.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-zoom-in',
          whoBadge: 'Declaración de 1814–1815 · Teremendo',
          caption: '«Español originario de Peribán y vecino de Araceo» — en las faldas del Pico de Tancítaro.',
          recordSrc: 'assets/rec_1815_jose_luis_balderas_oregel_teremendo.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PALABRAS BAJO JURAMENTO',
            quote: '«Español originario de Peribán y vecino de Araceo.»',
            meta: 'Diligencias matrimoniales · Teremendo, 1814–1815'
          }
        },
        {
          img: 'assets/place_valderas_leon_spain.jpg',
          fit: 'cover',
          pos: '50% 45%',
          kb: 'kb-pan-right',
          whoBadge: 'Villa de Valderas · León, España',
          caption: 'El eco verdadero de la historia familiar: de la antigua villa de Valderas al apellido Balderas en Michoacán.',
          secondary: {
            kind: 'quote',
            eyebrow: 'DE VALDERAS A BALDERAS',
            quote: '«Con los siglos en tierras de Michoacán, la antigua grafía Valderas se suavizó en Balderas.»',
            meta: 'Memoria familiar confirmada con honestidad'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1815_jose_luis_balderas_oregel_teremendo.jpg',
          title: 'Matrimonio de José Luis Balderas y Margarita Oregel (1815)',
          date: '11 de enero de 1815 (diligencias de 1814)',
          place: 'Parroquia de Teremendo, Michoacán',
          whoForCata: 'Tus quintos abuelos (el abuelo de tu tatarabuelo Víctor)',
          queCuenta: 'En las diligencias previas de 1814 y el matrimonio de enero de 1815 en Teremendo, José Luis Balderas declaró ser «español originario de Peribán y vecino de Araceo», revelando el origen de la rama directa Balderas en Peribán.',
          lecturaClara: 'Teremendo, 11 de enero de 1815:\nMatrimonio de José Luis Balderas (originario de Peribán, hijo de José Francisco Balderas y María Dolores Rosales) con María Margarita Oregel González.',
          fuente: 'Archivo Parroquial de Teremendo, Michoacán (1814–1815).'
        },
        {
          src: 'assets/rec_1803_jose_luis_valderas_teremendo.jpg',
          title: 'Primer Registro de José Luis Valderas en Teremendo (1803)',
          date: 'Agosto de 1803',
          place: 'Parroquia de Teremendo, Michoacán',
          whoForCata: 'Tu quinto abuelo José Luis Balderas / Valderas',
          queCuenta: 'Confirma la presencia de José Luis Valderas en la sierra de Teremendo a inicios del siglo XIX y nombra a sus padres, José Francisco Balderas y María Dolores Rosales.',
          lecturaClara: 'Registro parroquial de Teremendo de agosto de 1803 donde aparece José Luis Valderas, hijo de José Francisco Valderas y María Dolores Rosales.',
          fuente: 'Archivo Parroquial de Teremendo, Michoacán (1803).'
        }
      ]
    },

    /* ======================== ESCENA 11 ======================== */
    {
      id: 11,
      slug: 'el-milagro-del-lago-de-cuitzeo-1701',
      title: 'El Milagro del Lago de Cuitzeo: Ferreira en 1701',
      stepIndex: 3,
      stepLabel: 'MICHOACÁN ANTIGUO',
      branchId: 'toledo_cuitzeo',
      mood: 'ternura',
      era: 'Santa Ana Maya · 1701 y 1717',
      kicker: 'CAMBIO DE RAMA · LAGO DE CUITZEO, 1701',
      audioSrc: 'audio/escena_11.mp3',
      dur: 73.54,
      beatStarts: [0.0, 27.23, 46.2],
      beatDurs: [26.2, 17.92, 25.36],
      breadcrumbChain: ['Cata', 'Tu abuelo: Francisco', 'Tu bisabuela: María de Jesús Toledo (1888)', '5 generaciones en Michoacán', 'María de Guadalupe Ferreira (1701)'],
      activeIndex: 4,
      beats: [
        {
          start: 0.0,
          dur: 26.2,
          visualIndex: 0,
          text: 'Ahora hacemos una pausa muy clara para cambiar de rama — y prepárate, Cata, porque aquí viene el descubrimiento más asombroso de toda nuestra historia. Regresamos a tu bisabuela María de Jesús Toledo, la mamá de tu abuelo Francisco, y seguimos hacia atrás su propia familia michoacana, rumbo al norte, hasta la orilla del Lago de Cuitzeo, en el antiguo convento de Santa Ana Maya.'
        },
        {
          start: 27.23,
          dur: 17.92,
          visualIndex: 1,
          text: 'Allí, el primero de diciembre de mil setecientos uno, llevaron a la pila bautismal a una niña de seis días de nacida — antepasada directa de tu bisabuela María de Jesús y de toda tu familia. ¿Sabes cómo se llamaba aquella niña? María de Guadalupe Ferreira Calderón.'
        },
        {
          start: 46.2,
          dur: 25.36,
          visualIndex: 2,
          text: 'Dieciséis años después, el diez de julio de mil setecientos diecisiete, el padre de aquella niña — hijo de Joseph de Ferreyra y María Meléndez — estampó su firma con pulso sereno: Adriano de Ferreyra. Tu hermana Vicky se casó con un Ferreira en mil novecientos noventa y tres sin imaginar jamás que ese mismo apellido ya vivía en tu propia sangre desde mil setecientos uno — doscientos noventa y dos años antes.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_lake_cuitzeo_michoacan.jpg',
          fit: 'cover',
          pos: '50% 50%',
          kb: 'kb-pan-left',
          svgEffect: 'route-cuitzeo',
          whoBadge: 'Lago de Cuitzeo · Rumbo a Santa Ana Maya',
          caption: 'Cambiamos a la rama azul Talavera: la familia de tu bisabuela María de Jesús Toledo.',
          secondary: {
            kind: 'photo',
            img: 'assets/place_cuitzeo_augustinian_convent.jpg',
            pos: '50% 42%',
            caption: 'Antiguo convento agustino a orillas del Lago de Cuitzeo'
          }
        },
        {
          img: 'assets/rec_1701_maria_guadalupe_ferreira_baptism.jpg',
          fit: 'focus-1701',
          pos: '26% 58%',
          kb: 'kb-gentle-float',
          whoBadge: '1 de diciembre de 1701 · María de Guadalupe Ferreira',
          caption: 'Bautismo original en Santa Ana Maya: tu octava abuela (nueve generaciones antes que tú).',
          recordSrc: 'assets/rec_1701_maria_guadalupe_ferreira_baptism.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: '292 AÑOS ANTES DE 1993',
            quote: '«María de Guadalupe Ferreira Calderón · bautizada el 1 de diciembre de 1701 en Santa Ana Maya.»',
            meta: 'Antepasada directa de tu bisabuela María de Jesús Toledo'
          }
        },
        {
          img: 'assets/rec_1717_adriano_ferreyra_signature.jpg',
          fit: 'focus-1717',
          pos: '80% 78%',
          kb: 'kb-none',
          svgEffect: 'signature-halo-1717',
          whoBadge: 'Firma original de 1717 · «Adriano de Ferreyra»',
          caption: 'El 10 de julio de 1717, el padre de aquella niña firmó de su puño y letra en Santa Ana Maya.',
          recordSrc: 'assets/rec_1717_adriano_ferreyra_signature.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'LA GRAN COINCIDENCIA',
            quote: '«Vicky se casó con un Ferreira en 1993 sin saber que ese mismo apellido ya vivía en su propia sangre desde 1701.»',
            meta: 'Adriano de Ferreyra · Hijo de Joseph de Ferreyra y María Meléndez'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1701_maria_guadalupe_ferreira_baptism.jpg',
          title: 'Bautismo de María de Guadalupe Ferreira Calderón (1701)',
          date: '1 de diciembre de 1701 (nacida el 25 de noviembre de 1701)',
          place: 'Parroquia de Santa Ana Maya, Lago de Cuitzeo, Michoacán',
          whoForCata: 'Tu octava abuela (nueve generaciones antes que tú, por tu bisabuela María de Jesús Toledo)',
          queCuenta: 'El hallazgo más emocionante de toda la investigación: el 1 de diciembre de 1701 fue bautizada en Santa Ana Maya una niña española llamada María de Guadalupe Ferreira Calderón, antepasada directa documentada generación por generación hasta tu abuelo Francisco y tu papá Pedro — 292 años antes de la boda de Vicky con Frank Ferreira.',
          lecturaClara: 'Libro de Bautismos de Santa Ana Maya (1 de diciembre de 1701):\n«María de Guadalupe · En el año de mil setecientos y uno en primero de diciembre... bauticé solemnemente a María de Guadalupe, hija legítima de Adriano de Ferreyra y de Catharina Calderón, españoles, de seis días nacida, del Puesto del Zapote...»',
          fuente: 'Archivo Parroquial de Santa Ana Maya, Michoacán · Libro de Bautismos de 1701.'
        },
        {
          src: 'assets/rec_1717_adriano_ferreyra_signature.jpg',
          title: 'Firma Autógrafa de Adriano de Ferreyra (1717)',
          date: '10 de julio de 1717',
          place: 'Santa Ana Maya / Diócesis de Valladolid (Morelia), Michoacán',
          whoForCata: 'Tu noveno abuelo: Adriano de Ferreyra (padre de María de Guadalupe)',
          queCuenta: 'Documento manuscrito del 10 de julio de 1717 donde Adriano de Ferreyra declara ser hijo de Joseph de Ferreyra y María Meléndez, y estampa al pie su propia firma con trazo firme: «Adriano de Ferreyra».',
          lecturaClara: 'Expediente matrimonial del 10 de julio de 1717:\nAdriano de Ferreyra, español, vecino del pueblo de Santa Ana Maya, hijo legítimo de Joseph de Ferreyra y de María Meléndez.\n\nFirma al calce de su puño y letra:\n«Adriano de Ferreyra»',
          fuente: 'Archivo Histórico Diocesano de Michoacán (Valladolid / Morelia), 1717.'
        }
      ]
    },

    /* ======================== ESCENA 12 ======================== */
    {
      id: 12,
      slug: 'de-cuitzeo-a-sierra-de-pinos',
      title: 'El Puente Hacia el Pasado: De Cuitzeo a Sierra de Pinos',
      stepIndex: 4,
      stepLabel: '1585 · EL ORIGEN',
      branchId: 'toledo_cuitzeo',
      mood: 'horizonte',
      era: 'Yuriria y Sierra de Pinos · 1647–1677',
      kicker: 'RAMA TOLEDO Y FERREIRA · YURIRIA Y PINOS, 1647–1677',
      audioSrc: 'audio/escena_12.mp3',
      dur: 56.19,
      beatStarts: [0.0, 16.02, 31.44],
      beatDurs: [14.99, 14.37, 22.78],
      breadcrumbChain: ['Cata', 'María de Guadalupe Ferreira (1701)', 'Su madre: Catharina Calderón', 'Yuriria (1677) y Sierra de Pinos (1647)'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 14.99,
          visualIndex: 0,
          text: '¿Y de dónde venía la familia de la mamá de aquella niña Ferreira de mil setecientos uno? Para que nunca pierdas el hilo, Cata, seguimos un paso más atrás por el lado de su madre, Catharina Calderón, la esposa de Adriano de Ferreyra.'
        },
        {
          start: 16.02,
          dur: 14.37,
          visualIndex: 1,
          text: 'Los padres de Catharina se llamaban Diego Calderón y Luisa de Arroyo, quienes se casaron el veintiocho de febrero de mil seiscientos setenta y siete en el majestuoso pueblo antiguo de Yuriria, apenas al norte del Lago de Cuitzeo.'
        },
        {
          start: 31.44,
          dur: 22.78,
          visualIndex: 2,
          text: 'Y una generación antes, el tres de enero de mil seiscientos cuarenta y siete, los padres de Luisa — Jerónimo de Arroyo e Isabel de Ávalos — se habían casado en la Sierra de Pinos, en Zacatecas. Paso a paso, sin saltos, esta cadena de matrimonios nos lleva hasta la puerta misma del siglo dieciséis.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_cuitzeo_augustinian_convent.jpg',
          fit: 'cover',
          pos: '50% 42%',
          kb: 'kb-zoom-in',
          whoBadge: 'La familia de Catharina Calderón · Siglo XVII',
          caption: 'Seguimos hacia el norte del Lago de Cuitzeo, por la línea de la esposa de Adriano de Ferreyra.',
          secondary: {
            kind: 'photo',
            img: 'assets/rec_1718_villagomez_ferreira_marriage.jpg',
            pos: '50% 50%',
            caption: 'Matrimonio de María de Guadalupe Ferreira · 1718'
          }
        },
        {
          img: 'assets/rec_1677_diego_calderon_luisa_arroyo_yuriria.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'Yuriria · 28 de febrero de 1677',
          caption: 'Matrimonio original de Diego Calderón y Luisa de Arroyo — los padres de Catharina Calderón.',
          recordSrc: 'assets/rec_1677_diego_calderon_luisa_arroyo_yuriria.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PUENTE DE YURIRIA · 1677',
            quote: '«Casé y velé a Diego Calderón, español... con Luisa de Arroyo, hija legítima de Jerónimo de Arroyo y de Isabel de Quesada.»',
            meta: 'Parroquia de San Pablo, Yuriria · 28 de febrero de 1677'
          }
        },
        {
          img: 'assets/rec_1686_pedro_villagomez_geronima_salvatierra.jpg',
          fit: 'contain',
          pos: '50% 50%',
          kb: 'kb-gentle-float',
          whoBadge: 'De Yuriria (1677) a Sierra de Pinos (1647)',
          caption: 'Jerónimo de Arroyo e Isabel de Ávalos se casaron el 3 de enero de 1647 en Sierra de Pinos, Zacatecas.',
          recordSrc: 'assets/rec_1686_pedro_villagomez_geronima_salvatierra.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PASO A PASO HASTA EL SIGLO XVI',
            quote: '«1701 Santa Ana Maya → 1677 Yuriria → 1647 Sierra de Pinos → 1585 Santa María de los Lagos.»',
            meta: 'Cuatro siglos documentados sin un solo salto'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1677_diego_calderon_luisa_arroyo_yuriria.jpg',
          title: 'Matrimonio de Diego Calderón y Luisa de Arroyo en Yuriria (1677)',
          date: '28 de febrero de 1677',
          place: 'Parroquia de San Pablo, Yuriria, Guanajuato / Diócesis de Michoacán',
          whoForCata: 'Tus décimos abuelos (padres de Catharina Calderón)',
          queCuenta: 'Este libro matrimonial de 1677 en Yuriria conecta directamente a la familia Calderón–Ferreira del Lago de Cuitzeo con los padres de la novia en Sierra de Pinos, Zacatecas: Jerónimo de Arroyo e Isabel de Ávalos y Quesada.',
          lecturaClara: 'Parroquia de Yuriria, 28 de febrero de 1677:\n«Casé y velé in facie Ecclesiae a Diego Calderón, español, hijo legítimo de Diego Calderón y de Ana Vargas, de la jurisdicción de Salvatierra, con Luisa de Arroyo, hija legítima de Jerónimo de Arroyo y de Isabel de Quesada... Fray Francisco de Acosta.»',
          fuente: 'Archivo Parroquial de San Pablo, Yuriria · Libro de Matrimonios (1666–1682).'
        },
        {
          src: 'assets/rec_1718_villagomez_ferreira_marriage.jpg',
          title: 'Matrimonio de María de Guadalupe Ferreira y Gabriel de Villagómez (1718)',
          date: '2 de febrero de 1718',
          place: 'Santa Ana Maya / Yuriria',
          whoForCata: 'Tu octava abuela María de Guadalupe Ferreira al formar su familia',
          queCuenta: 'Confirma el matrimonio de la niña bautizada en 1701 con Gabriel de Villagómez Mejía, llevando la sangre Ferreira hacia las generaciones de Chucándiro.',
          lecturaClara: 'Registro matrimonial del 2 de febrero de 1718 entre Gabriel de Villagómez Mejía y María de Guadalupe Ferreira Calderón.',
          fuente: 'Archivo Parroquial de la región del Lago de Cuitzeo (1718).'
        }
      ]
    },

    /* ======================== ESCENA 13 ======================== */
    {
      id: 13,
      slug: 'tinta-de-1585-y-el-rayo-de-1629',
      title: 'Tinta de 1585 y el Rayo de 1629',
      stepIndex: 4,
      stepLabel: '1585 · EL ORIGEN',
      branchId: 'toledo_cuitzeo',
      mood: 'ternura',
      era: 'Santa María de los Lagos · 1530s–1629',
      kicker: 'EL DOCUMENTO MÁS ANTIGUO · LAGOS, 24 NOV. 1585',
      audioSrc: 'audio/escena_13.mp3',
      dur: 76.36,
      beatStarts: [0.0, 19.21, 44.84],
      beatDurs: [18.18, 24.58, 29.54],
      breadcrumbChain: ['Cata', 'Lago de Cuitzeo (1701)', 'Yuriria y Pinos (1647–1677)', 'Alonso de Quesada y Juana Bautista (1585 · Lagos)'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 18.18,
          visualIndex: 0,
          text: 'Dos generaciones antes de aquella boda en Sierra de Pinos, esa misma familia nos entrega la página más antigua que aún existe de nuestra historia: el veinticuatro de noviembre de mil quinientos ochenta y cinco, en Santa María de los Lagos, Jalisco. Cuatrocientos cuarenta y un años de tinta viva.'
        },
        {
          start: 19.21,
          dur: 24.58,
          visualIndex: 1,
          text: 'Ese día se casaron el Alférez Alonso de Quesada y Juana Bautista — abuelos maternos de Isabel de Ávalos. Juana era hija de Toribio Hernández de Arellano, nacido alrededor de mil quinientos treinta, y de Doña Isabel Hurtado de Mendoza, pobladores pioneros que llegaron apenas dos años después de fundarse Lagos en mil quinientos sesenta y tres.'
        },
        {
          start: 44.84,
          dur: 29.54,
          visualIndex: 2,
          text: 'Cuarenta y cuatro años después de aquella boda, el once de junio de mil seiscientos veintinueve, el sacerdote abrió el libro de entierros y escribió junto al nombre de Alonso de Quesada tres palabras inolvidables: "Matóle un rayo". Incluso existe hoy una hipótesis seria entre historiadores que investiga si aquel Alonso descendía de la familia de Doña Marina, La Malinche — un hilo antiguo que todavía se estudia con respeto.'
        }
      ],
      visuals: [
        {
          img: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          fit: 'focus-1585',
          pos: '38% 16%',
          kb: 'kb-gentle-float',
          whoBadge: '24 de noviembre de 1585 · 441 años de tinta viva',
          caption: 'Santa María de los Lagos, Jalisco — el documento original más antiguo de tu familia.',
          recordSrc: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'SIGLO XVI · NUEVA GALICIA',
            quote: '«...se velaron Alonso de Quesada y Juana Bautista, siendo testigos Francisco Muñoz, Rodrigo Muñoz, Luis López y el Capitán Sotomayor.»',
            meta: '24 de noviembre de 1585 · Firmado: Tomás Ruiz'
          }
        },
        {
          img: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          fit: 'focus-1585-zoom',
          pos: '42% 14%',
          kb: 'kb-zoom-in',
          whoBadge: 'Alférez Alonso de Quesada y Juana Bautista · 1585',
          caption: 'Juana era hija de Toribio Hernández de Arellano (~1530) y Doña Isabel Hurtado de Mendoza, pioneros de 1565.',
          recordSrc: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'PIONEROS DE 1565',
            quote: '«Toribio Hernández de Arellano (~1530) y Doña Isabel Hurtado de Mendoza llegaron a Lagos apenas dos años después de su fundación.»',
            meta: 'Tus decimocuartos abuelos · Santa María de los Lagos'
          }
        },
        {
          img: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          fit: 'focus-1585',
          pos: '38% 22%',
          kb: 'kb-gentle-float',
          svgEffect: 'lightning-1629',
          whoBadge: '11 de junio de 1629 · «Matóle un rayo»',
          caption: 'Tres palabras inolvidables en el libro de entierros de Lagos — y una hipótesis histórica aún en estudio.',
          recordSrc: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'NOTA HISTÓRICA HONESTA',
            quote: '«Historiadores de la Nueva Galicia investigan si Alonso descendía de la estirpe de Doña Marina, La Malinche — una hipótesis seria aún en estudio.»',
            meta: '11 de junio de 1629 · Santa María de los Lagos'
          }
        }
      ],
      records: [
        {
          src: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg',
          title: 'Matrimonio de Alonso de Quesada y Juana Bautista (24 de noviembre de 1585)',
          date: '24 de noviembre de 1585 (441 años de antigüedad)',
          place: 'Parroquia de Santa María de los Lagos (Lagos de Moreno, Jalisco)',
          whoForCata: 'Tus decimoterceros abuelos: Alférez Alonso de Quesada y Juana Bautista',
          queCuenta: 'La página original más antigua que se conserva de toda nuestra sangre. Escrita con tinta ferrogálica el 24 de noviembre de 1585 — apenas 22 años después de fundarse Santa María de los Lagos — registra la boda de Alonso de Quesada y Juana Bautista, cuyos descendientes caminaron hacia Sierra de Pinos (1647), Yuriria (1677) y el Lago de Cuitzeo (1701).',
          lecturaClara: 'Lectura del folio superior izquierdo (24 de noviembre de 1585):\n«...se velaron Alonso de Quesada y Juana Bautista, siendo testigos Francisco Muñoz y Rodrigo Muñoz y Luis López y el Capitán Sotomayor...»\n\nFirma del sacerdote:\n«Tomás Ruiz»\n\nNota histórica posterior: El 11 de junio de 1629, el libro de defunciones de Lagos registró la muerte de Alonso con tres palabras: «Matóle un rayo».',
          fuente: 'Parroquia de Santa María de los Lagos, Jalisco · Libro más antiguo de matrimonios (1585).'
        }
      ]
    },

    /* ======================== ESCENA 14 ======================== */
    {
      id: 14,
      slug: 'casi-quinientos-anos-en-un-solo-mapa',
      title: 'Casi Quinientos Años en Un Solo Mapa',
      stepIndex: 4,
      stepLabel: '1585 · EL ORIGEN',
      branchId: 'generacion',
      mood: 'hogar',
      era: '1530s – Hoy',
      kicker: 'EL MAPA COMPLETO · CASI QUINIENTOS AÑOS',
      audioSrc: 'audio/escena_14.mp3',
      dur: 57.73,
      beatStarts: [0.0, 18.9, 39.22],
      beatDurs: [17.87, 19.28, 16.54],
      breadcrumbChain: ['1585 Lagos', '1701 Cuitzeo (Ferreira)', '1779 Peribán y 1911 El Salto', '1953 Nuevo Laredo', 'Hoy · Cata y Frank'],
      activeIndex: 4,
      beats: [
        {
          start: 0.0,
          dur: 17.87,
          visualIndex: 0,
          text: 'Ahora hagamos una pausa, Cata, y miremos el mapa completo con el corazón en calma. Desde los pioneros de mil quinientos treinta y la tinta de mil quinientos ochenta y cinco en Lagos, pasando por Sierra de Pinos, Yuriria y aquel apellido Ferreira junto al Lago de Cuitzeo en mil setecientos uno.'
        },
        {
          start: 18.9,
          dur: 19.28,
          visualIndex: 1,
          text: 'Hasta los Balderas de Peribán y Teremendo, tus abuelos Francisco y Martina con sus diez hijos en El Salto, el retrato joven de tu papá Pedro en Nuevo Laredo en mil novecientos cincuenta y tres, y los patios de cantera rosa de Morelia donde tú y mi mamá estudiaron juntas.'
        },
        {
          start: 39.22,
          dur: 16.54,
          visualIndex: 2,
          text: 'Mientras tanto, del otro lado del océano, otra familia salía de las islas Azores rumbo a Rhode Island, hasta que aquella fábrica junto al Río Bravo acercó dos historias que llevaban siglos caminando hacia el mismo encuentro — y todo ese valor hoy vive también en mí.'
        }
      ],
      visuals: [
        {
          img: 'assets/place_lake_cuitzeo_michoacan.jpg',
          fit: 'cover',
          pos: '50% 48%',
          kb: 'kb-pan-right',
          svgEffect: 'map-500-years',
          whoBadge: 'De 1585 a 1701 · Lagos, Pinos, Yuriria y Cuitzeo',
          caption: 'Cuatro siglos de tinta, caminos de sierra y nombres guardados con amor.',
          secondary: {
            kind: 'quote',
            eyebrow: 'EL RECORRIDO COMPLETO',
            quote: '«1585 Lagos → 1647 Pinos → 1677 Yuriria → 1701 Cuitzeo → 1779 Peribán → 1911 El Salto → 1953 Nuevo Laredo → Hoy.»',
            meta: 'Quince generaciones de memoria viva'
          }
        },
        {
          img: 'assets/place_morelia_cathedral.jpg',
          fit: 'cover',
          pos: '50% 40%',
          kb: 'kb-zoom-in',
          whoBadge: 'Peribán · Teremendo · El Salto · Nuevo Laredo · Morelia',
          caption: 'Cada generación preparó con esfuerzo el camino para la siguiente.',
          secondary: {
            kind: 'photo',
            img: 'assets/portrait_1953_Pedro_Balderas_Arteaga_Laredo_Card.jpg',
            pos: '64% 44%',
            caption: 'Tu papá Pedro en 1953 · puente hacia tu generación'
          }
        },
        {
          img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_man_and_child.jpg',
          fit: 'cover',
          pos: '50% 28%',
          kb: 'kb-gentle-float',
          whoBadge: 'Dos historias en un mismo encuentro',
          caption: 'De Michoacán y de las islas Azores, dos familias reunidas junto al Río Bravo.',
          recordSrc: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_man_and_child.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_fountain_with_child.jpg',
            pos: '50% 30%',
            caption: 'Vicky y Frank · la nueva generación'
          }
        }
      ],
      records: [
        {
          src: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_man_and_child.jpg',
          title: 'Frank Sr., Vicky y Frank Jr. — Dos Familias Unidas',
          date: 'Años 2000',
          place: 'Del Rio y Ciudad Acuña',
          whoForCata: 'Tu hermana Vicky, tu cuñado Frank y tu sobrino Frank',
          queCuenta: 'Después de siglos de historia paralela — los Balderas, Arteaga, Toledo y Ferreira en Michoacán, y la familia Ferreira desde las islas Azores hasta Rhode Island — ambos caminos se unieron junto al Río Bravo.',
          lecturaClara: 'Recuerdo familiar de Vicky, Frank y su hijo Frank Emanuel Ferreira Balderas.',
          fuente: 'Álbum fotográfico familiar.'
        }
      ]
    },

    /* ======================== ESCENA 15 ======================== */
    {
      id: 15,
      slug: 'siempre-en-la-luz-para-ti-cata',
      title: 'Siempre en la Luz: Para Ti, Cata',
      stepIndex: 4,
      stepLabel: '1585 · EL ORIGEN',
      branchId: 'generacion',
      mood: 'hogar',
      era: 'Por Siempre',
      kicker: 'SIEMPRE EN LA LUZ · PARA TI, CATA',
      audioSrc: 'audio/escena_15.mp3',
      dur: 67.66,
      beatStarts: [0.0, 22.37, 45.88],
      beatDurs: [21.34, 22.47, 17.5],
      breadcrumbChain: ['Pedro y Artemia', 'Benito', 'Vicky (1960–2018)', 'Cata', 'Frank'],
      activeIndex: 3,
      beats: [
        {
          start: 0.0,
          dur: 21.34,
          visualIndex: 0,
          text: 'Sé que en estos años el corazón ha cargado ausencias muy grandes: tu papá Pedro, tu hermano Benito y mi querida mamá Vicky — nacida el veinte de abril de mil novecientos sesenta y partida el primero de febrero de dos mil dieciocho — mientras tu mamá Artemia y tú han sido siempre el pilar de amor de esta familia.'
        },
        {
          start: 22.37,
          dur: 22.47,
          visualIndex: 1,
          text: 'Pero mirar estas páginas antiguas nos recuerda una verdad que consuela el alma: nadie a quien amamos se borra jamás. La fuerza de tu papá en aquel retrato de mil novecientos cincuenta y tres, la ternura de tu hermano, y la luz tan hermosa de tu hermana Vicky siguen vivas en cada historia que contamos y en tus manos generosas de enfermera.'
        },
        {
          start: 45.88,
          dur: 17.5,
          visualIndex: 2,
          text: 'Gracias, Cata, por quererme desde niño y por haber estado siempre ahí para mí y para mi mamá. Cuando quieras ver con calma los nombres de todos tus tíos, primos y documentos antiguos, ahí te dejo también nuestro archivo familiar. Para ti, Cata — con todo mi cariño, Frank.'
        }
      ],
      visuals: [
        {
          img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_woman_and_child.jpg',
          fit: 'cover',
          pos: '50% 28%',
          kb: 'kb-gentle-float',
          whoBadge: 'Pedro y Artemia · Benito · Vicky · Cata',
          caption: 'El amor que construyeron juntos sigue abrazando a toda la familia.',
          recordSrc: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_woman_and_child.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'EN MEMORIA Y GRATITUD',
            quote: '«Tu papá Pedro, tu hermano Benito y mi mamá Vicky (1960–2018) viven para siempre en nuestra luz.»',
            meta: 'Con amor eterno · Familia Balderas Sánchez'
          }
        },
        {
          img: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          fit: 'cover',
          pos: '50% 22%',
          kb: 'kb-zoom-in',
          whoBadge: 'Nadie a quien amamos se borra jamás',
          caption: 'La fuerza de tu papá, la ternura de Benito y la luz hermosa de tu hermana Vicky viven en nosotros.',
          recordSrc: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          secondary: {
            kind: 'photo',
            img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_1993-09-18_kitchen.jpg',
            pos: '50% 35%',
            caption: 'Vicky sonriendo · 18 de septiembre de 1993'
          }
        },
        {
          img: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg',
          fit: 'cover',
          pos: '50% 26%',
          kb: 'kb-gentle-float',
          whoBadge: 'Para ti, Cata — con todo mi cariño, Frank',
          caption: 'Gracias por quererme desde niño y por ser siempre un pilar de amor.',
          recordSrc: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg',
          secondary: {
            kind: 'quote',
            eyebrow: 'CON TODO MI CARIÑO',
            quote: '«Para ti, Cata — con todo mi cariño, Frank.»',
            meta: 'Nuestra Sangre y Nuestra Luz'
          }
        }
      ],
      records: [
        {
          src: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg',
          title: 'Vicky y Frank Pequeño — Siempre en la Luz',
          date: 'Recuerdo de infancia',
          place: 'Hogar familiar',
          whoForCata: 'Tu hermana Vicky y tu sobrino Frank, con gratitud eterna para ti, Cata',
          queCuenta: 'Cierre de este homenaje familiar dedicado a ti, Cata: gratitud por toda una vida de amor silencioso hacia Vicky, hacia Frank y hacia toda la familia.',
          lecturaClara: '«Para ti, Cata — con todo mi cariño, Frank.»',
          fuente: 'Álbum fotográfico familiar.'
        },
        {
          src: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_1993-09-18_kitchen.jpg',
          title: 'Vicky el Día de Su Boda (18 de septiembre de 1993)',
          date: '18 de septiembre de 1993',
          place: 'Celebración familiar',
          whoForCata: 'La sonrisa luminosa de tu hermana Vicky',
          queCuenta: 'Fotografía espontánea del 18 de septiembre de 1993 que guarda la alegría serena de Vicky en un día inolvidable.',
          lecturaClara: '18 de septiembre de 1993 · Recuerdo lleno de luz de tu hermana Vicky.',
          fuente: 'Álbum fotográfico familiar.'
        }
      ]
    }
  ];

  const TOTAL_DURATION = SCENES.reduce((acc, s) => acc + s.dur, 0);

  return {
    title: 'Nuestra Sangre y Nuestra Luz',
    dedication: 'Para ti, Cata — con todo mi cariño, Frank',
    branches: BRANCHES,
    steps: STEPS,
    scenes: SCENES,
    totalDuration: TOTAL_DURATION
  };
})();

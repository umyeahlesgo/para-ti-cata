/* ==========================================================================
   ARBOL-DATA.JS — Árbol Familiar Paso a Paso y Galería para Cata
   100% Verificado con fuentes primarias de archivo
   Español de México natural (es-MX) · Cero fechas inventadas · Cero sobrecarga
   ========================================================================== */

window.ARBOL_CATA = {
  branches: {
    generacion: {
      id: 'generacion',
      label: 'Oro Cantera · Tu Familia',
      shortLabel: 'Tu Familia',
      color: '#e5c07b',
      accent: '#d9957a'
    },
    balderas: {
      id: 'balderas',
      label: 'Terracota Balderas · Papá Pedro y Abuelo Francisco',
      shortLabel: 'Rama Balderas',
      color: '#d4845a',
      accent: '#d9957a'
    },
    arteaga: {
      id: 'arteaga',
      label: 'Verde Arteaga · Abuela Martina',
      shortLabel: 'Rama Arteaga',
      color: '#74a383',
      accent: '#91bc9e'
    },
    toledo_cuitzeo: {
      id: 'toledo_cuitzeo',
      label: 'Azul Talavera · Cuitzeo, Ferreira y 1585',
      shortLabel: 'Rama Cuitzeo · 1585',
      color: '#5c92c4',
      accent: '#82b0dc'
    },
    artemia: {
      id: 'artemia',
      label: 'Rosa Bugambilia · Rama Mamá Artemia (1595–1967)',
      shortLabel: 'Rama Mamá Artemia',
      color: '#c97b96',
      accent: '#e0a3b8'
    }
  },

  chapters: [
    /* ----------------------------------------------------------------------
       CAPÍTULO 1 — TU GENERACIÓN Y TU FAMILIA
       ---------------------------------------------------------------------- */
    {
      id: 'generacion',
      number: 'Capítulo 1',
      title: 'Tu Generación y Tu Familia',
      era: '1960 – Hoy · Morelia, Ciudad Acuña y Del Rio',
      branch: 'generacion',
      defaultOpen: true,
      intro: 'Empezamos por ti, por tus hermanos Vicky y Benito, por tu cuñado Frank y por tu sobrino Frank — el corazón cercano desde donde se abre toda esta historia.',
      people: [
        {
          id: 'cata',
          name: 'Cata',
          formalName: 'Catalina Balderas Sánchez',
          relation: 'Tú · Protagonista de este homenaje',
          dates: 'Morelia · Ciudad Acuña',
          branch: 'generacion',
          badge: 'Enfermería · UMSNH',
          summary: 'Enfermera formada en la Escuela de Enfermería de la Universidad Michoacana de San Nicolás de Hidalgo, y pilar silencioso de cariño para toda la familia.',
          chain: ['Cata'],
          story: [
            'En los mismos años en que tu hermana Vicky estudiaba Ingeniería Química en Morelia, tú caminaste los pasillos de la histórica Escuela de Enfermería de la UMSNH — ubicada desde 1978 en la Calzada Ventura Puente #115, con prácticas clínicas en el Hospital Civil "Dr. Miguel Silva".',
            'Llevas en el corazón la tradición nicolaita de la Imposición de Cofias y del Paso de la Luz: el compromiso de acompañar y cuidar a quienes sufren con serenidad y entrega.',
            'El 29 de mayo de 2009, cuando tu sobrino Frank cumplió seis años en Ciudad Acuña, el Periódico Zócalo guardó para siempre la alegría de aquel día nombrando a quienes organizaron la fiesta con tanto cariño: sus papás y "su tía Catalina Balderas".'
          ],
          highlights: [
            'Formada en la Escuela de Enfermería de la UMSNH en Morelia, Michoacán.',
            'Hija de José Pedro Balderas Arteaga y Artemia Sánchez; hermana de Vicky y Benito.',
            'Nombrada en la nota del Periódico Zócalo del 29 de mayo de 2009 en el cumpleaños número 6 de Frank.'
          ],
          docs: [
            { asset: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg', label: 'Recorte del Periódico Zócalo (29 mayo 2009)' },
            { asset: 'assets/place_umsnh_san_nicolas.jpg', label: 'Colegio de San Nicolás · UMSNH, Morelia' },
            { asset: 'assets/place_morelia_aqueduct.jpg', label: 'Acueducto de Morelia · Cantera Rosa' }
          ]
        },
        {
          id: 'vicky',
          name: 'Tu hermana Vicky',
          formalName: 'Eduviges "Vicky" Balderas Sánchez',
          relation: 'Tu hermana · Mamá de Frank',
          dates: '20 de abril de 1960 – 1 de febrero de 2018',
          branch: 'generacion',
          badge: 'Ing. Química UMSNH · 1989',
          thumb: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
          summary: 'Ingeniera Química por la UMSNH, pionera ambiental en Ciudad Acuña durante 14 años en General Electric, esposa de Frank Sr. y mamá inolvidable de Frank.',
          chain: ['Cata', 'Tu hermana: Vicky (1960–2018)'],
          story: [
            'Nacida el 20 de abril de 1960 en Michoacán, Vicky estudió Ingeniería Química en la Universidad Michoacana (titulada en 1989, Cédula Profesional 1344431), en una época en que apenas el 6.5% de quienes estudiaban esa carrera en México eran mujeres.',
            'Al llegar a Ciudad Acuña se convirtió en voz respetada por el cuidado ambiental en la frontera: el 7 de diciembre de 1992 apareció en primera plana del Del Rio News-Herald. Después dedicó 14 años a GE Lighting (Aparatos Eléctricos de Acuña), donde fungió como Representante Legal ambiental (registro GRME-01-05-002-145-2009) y ayudó a obtener tres premios nacionales de Empresa Segura y certificaciones de Industria Limpia.',
            'El 18 de septiembre de 1993 se casó con Francis "Frank" C. Ferreira, con quien compartió más de veinticuatro años de matrimonio y vio nacer a su hijo Frank el 10 de abril de 2003. Partió el 1 de febrero de 2018 en Del Rio, Texas, dejando una luz que jamás se apaga.'
          ],
          highlights: [
            'Nacida el 20 de abril de 1960 en Michoacán; falleció el 1 de febrero de 2018 en Del Rio, Texas (57 años).',
            'Ingeniera Química por la UMSNH (1989, Cédula Profesional 1344431).',
            '14 años en GE Lighting Acuña (Aparatos Eléctricos de Acuña); Representante Legal en el padrón ambiental de Coahuila.',
            'Casada el 18 de septiembre de 1993 con Francis "Frank" C. Ferreira.'
          ],
          docs: [
            { asset: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg', label: 'Retrato de tu hermana Vicky' },
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_wedding_dress.jpg', label: 'Boda de Vicky y Frank (18 sep. 1993)' },
            { asset: 'assets/rec_2009_coahuila_sma_ge_acuna.jpg', label: 'Registro ambiental de Vicky en GE Acuña (2009)' },
            { asset: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg', label: 'Cumpleaños de Frank en Periódico Zócalo (2009)' }
          ]
        },
        {
          id: 'benito',
          name: 'Tu hermano Benito',
          formalName: 'Benito Balderas Sánchez',
          relation: 'Tu hermano',
          dates: 'Se adelantó en el camino antes de febrero de 2018',
          branch: 'generacion',
          badge: 'En memoria amorosa',
          summary: 'Hijo de Pedro Balderas Arteaga y Artemia Sánchez; hermano querido de Vicky y tuyo, siempre presente en el corazón de la familia.',
          chain: ['Cata', 'Tu hermano: Benito Balderas Sánchez'],
          story: [
            'Benito compartió contigo y con Vicky el hogar formado por tus padres Pedro y Artemia.',
            'Se adelantó en el camino antes de la partida de tu hermana Vicky en febrero de 2018, y permanece guardado con todo cariño en la memoria viva de tu familia.'
          ],
          highlights: [
            'Hijo de José Pedro Balderas Arteaga y Artemia Sánchez.',
            'Hermano de Vicky y Cata; honrado con respeto y ternura sin incluir fechas no confirmadas en actas.'
          ],
          docs: [
            { asset: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg', label: 'Retrato de su papá Pedro (1953)' }
          ]
        },
        {
          id: 'frank-sr',
          name: 'Tu cuñado Frank',
          formalName: 'Francis "Frank" C. Ferreira',
          relation: 'Tu cuñado · Esposo de Vicky',
          dates: 'Casado con Vicky el 18 de septiembre de 1993',
          branch: 'generacion',
          badge: 'De Rhode Island a Del Rio',
          thumb: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg',
          summary: 'De raíces azorianas en Rhode Island; llegó a la frontera en mayo de 1990 y compartió más de 24 años de matrimonio con tu hermana Vicky.',
          chain: ['Cata', 'Tu hermana: Vicky', 'Tu cuñado: Frank Sr. (1993)'],
          story: [
            'El traslado de plantas de General Electric hacia la frontera creó el puente inesperado que trajo a Frank desde Rhode Island hasta Del Rio, Texas en mayo de 1990.',
            'Allí conoció a tu hermana Vicky; se casaron el 18 de septiembre de 1993 vestidos de blanco y con collares de flores, uniendo sin saberlo un apellido — Ferreira — que ya vivía en tu propia sangre michoacana desde 1701.'
          ],
          highlights: [
            'Casado con Eduviges "Vicky" Balderas Sánchez el 18 de septiembre de 1993.',
            'Papá de Frank Emanuel Ferreira.'
          ],
          docs: [
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg', label: 'Vicky y Frank vestidos de blanco (1993)' },
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_1993-09-18_kitchen.jpg', label: 'Celebración del 18 de septiembre de 1993' },
            { asset: 'assets/place_del_rio_acuna_bridge.jpg', label: 'Puente Internacional Del Rio – Ciudad Acuña' }
          ]
        },
        {
          id: 'frank-jr',
          name: 'Tu sobrino Frank',
          formalName: 'Frank Emanuel Ferreira',
          relation: 'Tu sobrino · Hijo de Vicky y Frank',
          dates: 'Nacido el 10 de abril de 2003',
          branch: 'generacion',
          badge: 'Autor de este regalo',
          thumb: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg',
          summary: 'Hijo de tu hermana Vicky y de Frank Sr. Reunió esta película y este archivo con todo su agradecimiento para ti.',
          chain: ['Cata', 'Tu hermana: Vicky', 'Tu sobrino: Frank (2003)'],
          story: [
            'Nacido el 10 de abril de 2003, creció rodeado del amor de su mamá Vicky, su papá Frank y el cariño constante de ti en Ciudad Acuña y Del Rio.',
            'En mayo de 2009 el Periódico Zócalo retrató su fiesta de cumpleaños número 6 con pastel, pizza y mantel del Hombre Araña. Hoy reúne casi quinientos años de historia familiar para regalártelos con calma y gratitud.'
          ],
          highlights: [
            'Nacido el 10 de abril de 2003.',
            'En él se vuelven a unir la línea Ferreira de las islas Azores y la línea Ferreira de Santa Ana Maya, Michoacán (1701).'
          ],
          docs: [
            { asset: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg', label: 'Fiesta de 6 años en Periódico Zócalo (29 mayo 2009)' },
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_holding_baby.jpg', label: 'Vicky cargando a Frank bebé' },
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg', label: 'Vicky y Frank de niño' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 2 — TUS PADRES
       ---------------------------------------------------------------------- */
    {
      id: 'padres',
      number: 'Capítulo 2',
      title: 'Tus Padres',
      era: '1921 – Presente · Rancho El Salto, Nuevo Laredo y Ciudad Acuña',
      branch: 'balderas',
      defaultOpen: true,
      intro: 'Un solo paso atrás desde ti: tu papá José Pedro Balderas Arteaga — con su retrato original de 1953 — y tu mamá Artemia Sánchez.',
      people: [
        {
          id: 'pedro-papa',
          name: 'Tu papá: José Pedro Balderas Arteaga',
          formalName: 'José Pedro Balderas Arteaga',
          relation: 'Tu papá · Hijo de Francisco y Martina',
          dates: 'Nacido el 3 de mayo de 1921 en El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'Retrato y firma de 1953',
          thumb: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg',
          isPedroCard: true,
          summary: 'Nació en la sierra de El Salto a las 4:00 p.m. del 3 de mayo de 1921. En 1953, a los 32 años, dejó su fotografía y su firma en Nuevo Laredo antes de echar raíces en Ciudad Acuña.',
          chain: ['Cata', 'Tu papá: José Pedro Balderas (1921)'],
          story: [
            'Tu papá nació el 3 de mayo de 1921 a las cuatro de la tarde en el Rancho de El Salto, municipio de Chucándiro, Michoacán (Acta de Nacimiento #78). En el censo de El Salto del 15 de mayo de 1930 aparece como un niño de 9 años creciendo entre pinos y encinos junto a sus hermanos.',
            'Entre 1951 y 1954 vivió en la calle Simón Bolívar #926 en Nuevo Laredo, Tamaulipas, trabajando como comerciante cerca del puente internacional. Ya constaba como casado en enero de 1952. El 14 de mayo de 1953 tramitó su solicitud como trabajador agrícola bracero en Guadalajara, y cinco días después — el 19 de mayo de 1953 — quedó guardado este tesoro: su retrato joven a los 32 años y su firma de puño y letra en la Tarjeta #589497.',
            'Tras la gran inundación del Río Bravo en junio de 1954 (huracán Alice), él y varios de sus hermanos se establecieron río arriba en Ciudad Acuña, donde formó su hogar junto a tu mamá Artemia.'
          ],
          highlights: [
            'Nacido el 3 de mayo de 1921 a las 4:00 p.m. en Rancho El Salto, Chucándiro, Michoacán (Acta #78).',
            'Aparece a los 9 años en el Censo Nacional de El Salto del 15 de mayo de 1930.',
            'Residente y comerciante en Calle Simón Bolívar #926, Nuevo Laredo (1951–1954); solicitud Bracero en Guadalajara (14 mayo 1953).',
            'Retrato original y firma manuscrita del 19 de mayo de 1953 (Tarjeta fronteriza #589497).'
          ],
          docs: [
            { asset: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg', label: 'Retrato y firma de tu papá Pedro (19 mayo 1953)' },
            { asset: 'assets/rec_1921_jose_pedro_balderas_arteaga_birth.jpg', label: 'Acta de nacimiento en El Salto (3 mayo 1921)' },
            { asset: 'assets/rec_1952_pedro_bracero_guadalajara_card.jpg', label: 'Solicitud Bracero en Guadalajara (14 mayo 1953)' },
            { asset: 'assets/rec_1930_census_el_salto_children.jpg', label: 'Censo de El Salto (15 mayo 1930 · Pedro, 9 años)' }
          ]
        },
        {
          id: 'artemia-mama',
          name: 'Tu mamá: Artemia Sánchez Padilla',
          formalName: 'Artemia Sánchez Padilla',
          relation: 'Tu mamá · Hija de Graciano Sánchez Ayala y Catalina Padilla Batalla',
          dates: 'De El Salto, Chucándiro a Ciudad Acuña · Casada con Pedro antes de enero de 1952',
          branch: 'artemia',
          badge: 'Rama Mamá Artemia · 1595–1967',
          summary: 'Hija de tus abuelos Graciano Sánchez Ayala y Catalina Padilla Batalla, nacida en la tierra serrana de El Salto. Su linaje —hoy verificado con 25 documentos hasta 1595 y 1600— une Michoacán, Guanajuato y tu parentesco con don Miguel Hidalgo y Costilla.',
          chain: ['Cata', 'Tu mamá: Artemia Sánchez Padilla'],
          story: [
            'Artemia Sánchez Padilla creció en el Rancho de El Salto, Chucándiro, hija de tu abuelo Graciano Sánchez Ayala —el único evangelista entre doscientos vecinos en 1930— y de tu abuela Catalina Padilla Batalla, mujer lectora de quien llevas el nombre, Cata.',
            'Unió su vida a la de tu papá José Pedro Balderas Arteaga antes de enero de 1952 (cuando él ya constaba como casado en Nuevo Laredo) y juntos formaron un hogar lleno de entrega para sus tres hijos: Benito, Eduviges ("Vicky") y tú.',
            'En el Capítulo 8 ("Rama Mamá Artemia") puedes recorrer con calma todo su linaje verificado: desde tus abuelos Graciano y Catalina y tus bisabuelos Luis Padilla y Rosario Batalla hasta los Maciel de El Salto (1764), los Batalla de Silao y Marfil (1667), tu parentesco con don Miguel Hidalgo y Costilla (1630) y la Valladolid de 1595.'
          ],
          highlights: [
            'Hija de tus abuelos maternos Graciano Sánchez Ayala (n. 1890, El Salto) y Catalina Padilla Batalla (n. ~1909–1910, El Salto).',
            'Esposa de José Pedro Balderas Arteaga y madre de Benito, Vicky y Cata.',
            'Su rama materna está documentada paso a paso a lo largo de más de cuatro siglos (1595–1967) en el Capítulo 8.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1930_graciano_ebanjelista.jpg', label: 'Tu abuelo Graciano Sánchez en el Censo de El Salto (1930)' },
            { asset: 'assets/rec_artemia_1930_catalina_padilla.jpg', label: 'Tu abuela Catalina Padilla Batalla en El Salto (1930)' },
            { asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_felicidad_group.jpg', label: 'Recuerdo familiar de Vicky y los suyos' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 3 — TUS TÍOS (LOS DIEZ HIJOS DE FRANCISCO Y MARTINA)
       ---------------------------------------------------------------------- */
    {
      id: 'tios',
      number: 'Capítulo 3',
      title: 'Tus Tíos — Los Diez Hijos de Tus Abuelos Francisco y Martina',
      era: '1913 – 1980 · De El Salto a Ciudad Acuña, Nuevo Laredo, Morelia y Chicago',
      branch: 'balderas',
      defaultOpen: false,
      intro: 'De los diez hijos de tus abuelos Francisco Balderas Toledo y Martina Arteaga Escutia, nueve cuentan con actas parroquiales o civiles originales y una (Celerina) aparece en registros familiares. Aquí puedes conocer a cada uno con calma y solo con sus hijos confirmados en documentos primarios.',
      people: [
        {
          id: 'tio-sebastian',
          name: 'Tu tío Sebastián',
          formalName: 'José Sebastián Balderas Arteaga',
          relation: 'Tu tío paterno (1.º hijo · hermano mayor de tu papá)',
          dates: 'Nacido el 15 de febrero de 1913 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'Acta original',
          summary: 'Primogénito de tus abuelos Francisco y Martina. Casado en mayo de 1931 con Mariana Vieyra; su rama llegó a Fort Worth y Ciudad Acuña.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tío: Sebastián (1913)'],
          story: [
            'Nacido el 15 de febrero de 1913 en el Rancho de El Salto y bautizado ese mismo mes en San Nicolás Tolentino, Chucándiro. En el censo de mayo de 1930 vivía en El Salto junto a su mamá Martina.',
            'En mayo de 1931 se casó en Chucándiro con Mariana Vieyra. En documentos primarios están confirmados sus hijos (tus primos hermanos): Antonio Vieyra Balderas (nacido el 16 de septiembre de 1934; vivió en Fort Worth, Texas y Ciudad Acuña, casado con Teresa de Jesús Ramos) y José Balderas Vieyra (17 de marzo de 1937, El Salto – 6 de septiembre de 2006, Ciudad Acuña).'
          ],
          highlights: [
            'Nacido el 15 de febrero de 1913 en El Salto; bautizado en febrero de 1913 en Chucándiro.',
            'Casado en mayo de 1931 con Mariana Vieyra.',
            'Hijos confirmados en actas: Antonio Vieyra Balderas (1934) y José Balderas Vieyra (1937–2006, Ciudad Acuña).'
          ],
          docs: [
            { asset: 'assets/rec_1931_sebastian_mariana_vieyra_marriage.jpg', label: 'Acta de matrimonio con Mariana Vieyra (mayo 1931)' },
            { asset: 'assets/rec_1930_census_el_salto_martina_sebastian.jpg', label: 'Censo de El Salto (1930 · Martina y Sebastián)' }
          ]
        },
        {
          id: 'tio-ricardo',
          name: 'Tu tío Ricardo',
          formalName: 'Ricardo Balderas Arteaga',
          relation: 'Tu tío paterno (hermano de tu papá)',
          dates: 'Nacido ca. 1918–1920 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'Acta original',
          summary: 'Casado el 14 de febrero de 1936 en Chucándiro con Ofelia Tovar Guzmán; migró después a Ciudad Acuña.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tío: Ricardo'],
          story: [
            'Originario de El Salto, el 14 de febrero de 1936 contrajo matrimonio en Chucándiro con Ofelia Tovar Guzmán.',
            'Al igual que tu papá y varios de sus hermanos, echó raíces en Ciudad Acuña. En el acta civil de marzo de 1980 en Congregación Las Vacas (Acuña) constan dos de sus hijos (tus primos hermanos): León Balderas Tovar (fallecido en marzo de 1980 y sepultado en el Panteón de Dolores) y Juan Balderas Tovar, quien fungió como declarante.'
          ],
          highlights: [
            'Casado el 14 de febrero de 1936 en Chucándiro con Ofelia Tovar Guzmán.',
            'Hijos confirmados en acta de Acuña (1980): León Balderas Tovar y Juan Balderas Tovar.'
          ],
          docs: [
            { asset: 'assets/rec_1936_ricardo_ofelia_tovar_marriage.jpg', label: 'Matrimonio con Ofelia Tovar Guzmán (14 feb. 1936)' },
            { asset: 'assets/rec_1980_leon_balderas_tovar_acuna_death.jpg', label: 'Acta de su hijo León Balderas Tovar en Acuña (1980)' }
          ]
        },
        {
          id: 'tio-jesus-jaime',
          name: 'Tu tío Jesús Jaime',
          formalName: 'Jesús Jaime Balderas Arteaga',
          relation: 'Tu tío paterno (hermano de tu papá)',
          dates: 'ca. 1919 – 20 de julio de 1961 · Ciudad Acuña',
          branch: 'balderas',
          badge: 'Bolívar #926 · Registro original',
          summary: 'Esposo de Josefina San Juan Jaloma; compartió la casa familiar de Bolívar #926 en Nuevo Laredo y dejó su firma original "J. J. Balderaz" en 1952.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tío: Jesús Jaime (~1919–1961)'],
          story: [
            'Casado con Josefina San Juan Jaloma (nacida el 11 de diciembre de 1922 en San Luis Potosí), convivió con tu papá Pedro en la casa de la calle Simón Bolívar #926 en Nuevo Laredo, donde nació su hija confirmada (tu prima hermana) Elvia Balderas San Juan el 9 de junio de 1952.',
            'En diciembre de 1952 estampó su firma manuscrita "J. J. Balderaz" en la frontera. Años más tarde, ya establecido en Ciudad Acuña, falleció trágicamente el 20 de julio de 1961 a los 42 años (Acta #203, con su hermano Juan Balderas como testigo). En esa misma acta consta un dato valioso: tu abuela Martina ya era finada, mientras tu abuelo Francisco aún vivía.'
          ],
          highlights: [
            'Casado con Josefina San Juan Jaloma; residentes en Calle Simón Bolívar #926, Nuevo Laredo.',
            'Hija confirmada en tarjeta fronteriza: Elvia Balderas San Juan (n. 9 junio 1952, Nuevo Laredo).',
            'Fallecido trágicamente en Ciudad Acuña el 20 de julio de 1961 (42 años, Acta #203).'
          ],
          docs: [
            { asset: 'assets/rec_1952_josefina_sanjuan_bolivar926_card.jpg', label: 'Tarjeta de Josefina San Juan · Bolívar #926 (1952)' },
            { asset: 'assets/rec_1952_elvia_balderas_sanjuan_card.jpg', label: 'Tarjeta de su hija Elvia Balderas San Juan (1952)' },
            { asset: 'assets/rec_1961_jesus_jaime_balderas_acuna_death.jpg', label: 'Acta de Ciudad Acuña (20 julio 1961)' }
          ]
        },
        {
          id: 'tio-pedro-ref',
          name: 'Tu papá: José Pedro Balderas Arteaga',
          formalName: 'José Pedro Balderas Arteaga (4.º hijo)',
          relation: 'Tu papá · Hermano en el centro de los diez hijos',
          dates: 'Nacido el 3 de mayo de 1921 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'Tu papá · Retrato 1953',
          thumb: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg',
          isPedroCard: true,
          summary: 'Nacido en El Salto el 3 de mayo de 1921; comerciante en Simón Bolívar #926 en Nuevo Laredo y padre de Benito, Vicky y Cata.',
          chain: ['Cata', 'Tu papá: José Pedro Balderas (1921)'],
          story: [
            'Tu papá ocupa un lugar entrañable entre los diez hijos de Francisco y Martina: nacido en El Salto en 1921, creció junto a Sebastián, Ricardo, Jesús Jaime, Carolina, Belén, Juan, Ismael y Ofelia.',
            'Puedes ver su historia completa en el Capítulo 2 y admirar en grande su retrato y firma del 19 de mayo de 1953.'
          ],
          highlights: [
            'Nacido el 3 de mayo de 1921 a las 4:00 p.m. en Rancho El Salto (Acta #78).',
            'Retrato y firma manuscrita del 19 de mayo de 1953 en Nuevo Laredo (Tarjeta #589497).'
          ],
          docs: [
            { asset: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg', label: 'Retrato y firma de tu papá (19 mayo 1953)' },
            { asset: 'assets/rec_1921_jose_pedro_balderas_arteaga_birth.jpg', label: 'Acta de nacimiento en El Salto (1921)' }
          ]
        },
        {
          id: 'tia-carolina',
          name: 'Tu tía Carolina',
          formalName: 'Carolina Balderas Arteaga',
          relation: 'Tu tía paterna (hermana de tu papá)',
          dates: 'Nacida el 29 de noviembre de 1923 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'El Salto · Morelia · Chicago',
          summary: 'Nacida en El Salto en 1923; casada en 1941 con Heliodoro ("Eleodoro") González Villa, cuya rama se extendió a Morelia y Chicago.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tía: Carolina (1923)'],
          story: [
            'Nacida el 29 de noviembre de 1923 en El Salto (Acta #307), aparece de 6 años junto a tu papá Pedro en el Censo Nacional de mayo de 1930.',
            'El 12 de diciembre de 1941 se casó en Chucándiro con Heliodoro ("Eleodoro") González Villa — quien encabezó la solicitud agraria de los vecinos de El Salto publicada en el Diario Oficial de la Federación el 7 de agosto de 1948. Con el tiempo, su rama familiar echó raíces en Morelia y en Chicago (parroquia de St. Agnes of Bohemia, en La Villita).'
          ],
          highlights: [
            'Nacida el 29 de noviembre de 1923 en El Salto, Chucándiro (Acta #307).',
            'Casada el 12 de diciembre de 1941 con Heliodoro ("Eleodoro") González Villa.',
            'Rama familiar documentada entre El Salto, Morelia y Chicago.'
          ],
          docs: [
            { asset: 'assets/rec_1923_carolina_balderas_arteaga_birth.jpg', label: 'Acta de nacimiento en El Salto (29 nov. 1923)' },
            { asset: 'assets/rec_1941_carolina_eleodoro_gonzalez_marriage.jpg', label: 'Matrimonio con Heliodoro González (12 dic. 1941)' },
            { asset: 'assets/rec_1930_census_el_salto_children.jpg', label: 'Censo de El Salto (1930 · Carolina, 6 años)' }
          ]
        },
        {
          id: 'tia-belen',
          name: 'Tu tía Belén',
          formalName: 'Belén Balderas Arteaga',
          relation: 'Tu tía paterna (fallecida recién nacida)',
          dates: 'Febrero de 1926 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'Acta original',
          summary: 'Pequeña hermana de tu papá Pedro, nacida en febrero de 1926 en El Salto y fallecida de pulmonía siendo recién nacida el 16 de febrero de 1926.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tía: Belén (feb. 1926)'],
          story: [
            'En febrero de 1926 nació en el Rancho de El Salto la pequeña Belén Balderas Arteaga. El frío invierno de la sierra fue duro con los recién nacidos de aquella época, y el 16 de febrero de 1926 falleció de pulmonía siendo recién nacida (Acta #14), siendo sepultada en el Panteón Municipal de Chucándiro.',
            'Recordar su nombre hoy la mantiene abrazada dentro del círculo completo de los hijos de Francisco y Martina.'
          ],
          highlights: [
            'Nacida en febrero de 1926 en El Salto; fallecida de pulmonía siendo recién nacida el 16 de febrero de 1926 (Acta #14).',
            'Sepultada en el Panteón Municipal de Chucándiro.'
          ],
          docs: [
            { asset: 'assets/rec_1926_belen_balderas_death.jpg', label: 'Acta civil de la pequeña Belén (16 feb. 1926)' }
          ]
        },
        {
          id: 'tio-juan',
          name: 'Tu tío Juan',
          formalName: 'Juan Balderas Arteaga',
          relation: 'Tu tío paterno (hermano de tu papá)',
          dates: 'Nacido ca. 1927–1928 · El Salto, Chucándiro',
          branch: 'balderas',
          badge: 'El Salto · Ciudad Acuña',
          summary: 'Aparece de 2 años en el Censo de El Salto de 1930 y residía en Ciudad Acuña en julio de 1961, cuando acompañó a la familia tras la partida de Jesús Jaime.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tío: Juan (~1927)'],
          story: [
            'Juan nació hacia 1927–1928 en El Salto, donde el Censo del 15 de mayo de 1930 lo registra como un niño pequeño de 2 años junto a Pedro, Carolina e Ismael.',
            'Al igual que sus hermanos mayores, se trasladó a Ciudad Acuña, donde el 22 de julio de 1961 firmó como testigo presencial en el acta civil de su hermano Jesús Jaime. (Aunque una tarjeta fronteriza de Bolívar #926 conserva el nombre de Esther Herrera, no se ha localizado acta matrimonial que confirme parentesco, por lo que no se afirma aquí).'
          ],
          highlights: [
            'Registrado de 2 años en el Censo de El Salto del 15 de mayo de 1930.',
            'Residente en Ciudad Acuña en julio de 1961 (testigo en el acta de su hermano Jesús Jaime).'
          ],
          docs: [
            { asset: 'assets/rec_1930_census_el_salto_children.jpg', label: 'Censo de El Salto (1930 · Juan, 2 años)' },
            { asset: 'assets/rec_1961_jesus_jaime_balderas_acuna_death.jpg', label: 'Acta de Ciudad Acuña (1961 · Juan como testigo)' },
            { asset: 'assets/rec_1952_esther_herrera_bolivar926_card.jpg', label: 'Tarjeta de Bolívar #926 (referencia del domicilio, 1952)' }
          ]
        },
        {
          id: 'tio-ismael',
          name: 'Tu tío Ismael',
          formalName: 'Ismael Balderas Arteaga',
          relation: 'Tu tío paterno (hermano de tu papá)',
          dates: 'Bautizado en octubre de 1929 · Chucándiro',
          branch: 'balderas',
          badge: 'Bolívar #926 · Registro original',
          summary: 'Bautizado en octubre de 1929 en Chucándiro; casado el 30 de mayo de 1949 con María Oliva Aguilar Gaona. Papá de tu primo hermano Daniel.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tío: Ismael (1929)'],
          story: [
            'Bautizado en octubre de 1929 en Chucándiro, tenía apenas 7 meses cuando se levantó el Censo Nacional de El Salto en mayo de 1930.',
            'El 30 de mayo de 1949 se casó en Chucándiro con María Oliva Aguilar Gaona (nacida el 5 de octubre de 1928 en Chucándiro), quien también vivió en la casa familiar de Simón Bolívar #926 en Nuevo Laredo y nos dejó una hermosa tarjeta fronteriza con retrato en 1952 junto a su pequeño hijo confirmado (tu primo hermano) Daniel Balderas Aguilar, nacido el 23 de agosto de 1951 en Chucándiro.'
          ],
          highlights: [
            'Bautizado en octubre de 1929 en Chucándiro (7 meses en el Censo de mayo de 1930).',
            'Casado el 30 de mayo de 1949 con María Oliva Aguilar Gaona.',
            'Hijo confirmado en tarjeta fronteriza: Daniel Balderas Aguilar (n. 23 agosto 1951, Chucándiro).'
          ],
          docs: [
            { asset: 'assets/rec_1949_ismael_oliva_aguilar_marriage.jpg', label: 'Matrimonio con María Oliva Aguilar (30 mayo 1949)' },
            { asset: 'assets/rec_1952_oliva_aguilar_portrait_card.jpg', label: 'Retrato de tu tía Oliva Aguilar · Bolívar #926 (1952)' },
            { asset: 'assets/rec_1952_daniel_balderas_aguilar_card.jpg', label: 'Tarjeta de su hijo Daniel Balderas Aguilar (1952)' }
          ]
        },
        {
          id: 'tia-ofelia',
          name: 'Tu tía Ofelia',
          formalName: 'María Ofelia Balderas Arteaga',
          relation: 'Tu tía paterna (hermana menor de tu papá)',
          dates: 'Bautizada en agosto de 1932 · Chucándiro',
          branch: 'balderas',
          badge: 'Acta original',
          summary: 'Bautizada en agosto de 1932 en Chucándiro; casada en 1950 con Raúl Jiménez. Mamá de tu primo hermano Doroteo Balderas Jiménez.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Tu tía: Ofelia (1932)'],
          story: [
            'María Ofelia fue bautizada en agosto de 1932 en la parroquia de San Nicolás Tolentino de Chucándiro.',
            'En 1950 contrajo matrimonio en Chucándiro con Raúl Jiménez (hijo de Doroteo Jiménez y Concepción León). Entre sus hijos está confirmado por registro oficial federal (tu primo hermano) Doroteo Balderas Jiménez, nacido el 19 de abril de 1967 en El Salto y fallecido el 31 de enero de 1999 en Chicago, Illinois.'
          ],
          highlights: [
            'Bautizada en agosto de 1932 en Chucándiro.',
            'Casada en 1950 en Chucándiro con Raúl Jiménez.',
            'Hijo confirmado en registro federal: Doroteo Balderas Jiménez (1967, El Salto – 1999, Chicago).'
          ],
          docs: [
            { asset: 'assets/rec_1950_ofelia_raul_jimenez_marriage.jpg', label: 'Acta de matrimonio con Raúl Jiménez (1950)' }
          ]
        },
        {
          id: 'tia-celerina',
          name: 'Celerina (o Selebina) Balderas Arteaga',
          formalName: 'Nota familiar (acta aún pendiente de localizar)',
          relation: 'Posible tía paterna · Registrada solo en árboles familiares',
          dates: 'Acta original aún pendiente de localizar',
          branch: 'balderas',
          badge: 'Nota familiar',
          isFamilyNote: true,
          summary: 'Aparece nombrada en árboles genealógicos de la familia como Celerina o Selebina Balderas Arteaga, aunque todavía no se ha localizado un acta parroquial o civil.',
          chain: ['Cata', 'Tus abuelos: Francisco y Martina', 'Nota familiar: Celerina / Selebina'],
          story: [
            'La incluimos con total honestidad y respeto para no borrar a nadie que la memoria familiar recuerde, aclarando con transparencia que su acta de nacimiento o bautismo aún no aparece digitalizada en los libros disponibles de Chucándiro.'
          ],
          highlights: [
            'Registrada en árboles familiares como Celerina o Selebina Balderas Arteaga.',
            'Cero fechas afirmadas hasta localizar un documento original.'
          ],
          docs: [
            { asset: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg', label: 'Diligencias matrimoniales de Francisco y Martina (1911)' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 4 — TUS ABUELOS PATERNOS Y SUS HERMANOS
       ---------------------------------------------------------------------- */
    {
      id: 'abuelos',
      number: 'Capítulo 4',
      title: 'Tus Abuelos Paternos y Sus Hermanos',
      era: '1890 – 1961 · El Salto, Chucándiro, Fresno y Ciudad de México',
      branch: 'balderas',
      defaultOpen: false,
      intro: 'Los padres de tu papá Pedro: tu abuelo Francisco Balderas Toledo y tu abuela Martina Arteaga Escutia, junto con sus hermanos — cuyas ramas unieron Michoacán con California y la Ciudad de México.',
      people: [
        {
          id: 'abuelo-francisco',
          name: 'Tu abuelo paterno: Francisco Balderas Toledo',
          formalName: 'José Concepción Francisco Balderas Toledo',
          relation: 'Tu abuelo paterno · Papá de tu papá Pedro',
          dates: 'Nacido el 19 de noviembre de 1891 · Vivo aún en julio de 1961',
          branch: 'balderas',
          badge: 'El Salto · Chucándiro',
          summary: 'Nacido en El Salto en noviembre de 1891; se casó el 2 de diciembre de 1911 con Martina Arteaga Escutia y sacó adelante una familia de diez hijos en la sierra.',
          chain: ['Cata', 'Tu papá: Pedro (1921)', 'Tu abuelo: Francisco Balderas (1891)'],
          story: [
            'José Concepción Francisco nació el 19 de noviembre de 1891 en el Rancho de El Salto, Chucándiro, y fue bautizado el 8 de diciembre de ese año (folio 211). Quedó huérfano de padre a los seis años, cuando su papá Pedro Balderas falleció en 1898.',
            'El 11 de noviembre de 1911 presentó sus diligencias matrimoniales en Chucándiro y el 2 de diciembre de 1911 se casó por la Iglesia con Martina Arteaga Escutia. Como jornalero en El Salto sostuvo a sus diez hijos durante décadas de cambios profundos en Michoacán; aún vivía en julio de 1961.'
          ],
          highlights: [
            'Nacido el 19 de noviembre de 1891 en El Salto; bautizado el 8 de diciembre de 1891 en Chucándiro.',
            'Casado por la Iglesia el 2 de diciembre de 1911 con Martina Arteaga Escutia.',
            'Padre de diez hijos en El Salto; vivía aún en julio de 1961.'
          ],
          docs: [
            { asset: 'assets/rec_1891_francisco_balderas_toledo_baptism.jpg', label: 'Bautismo de tu abuelo Francisco (8 dic. 1891)' },
            { asset: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg', label: 'Expediente matrimonial con Martina (nov. 1911)' },
            { asset: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg', label: 'Mapa histórico de Chucándiro y El Salto (1839)' }
          ]
        },
        {
          id: 'abuela-martina',
          name: 'Tu abuela paterna: Martina Arteaga Escutia',
          formalName: 'Martina Arteaga Escutia',
          relation: 'Tu abuela paterna · Mamá de tu papá Pedro',
          dates: 'Nacida el 6 de noviembre de 1894 – Fallecida antes de julio de 1961',
          branch: 'arteaga',
          badge: 'Rama Arteaga · Chucándiro',
          summary: 'Nacida en Chucándiro en 1894; casada a los 17 años con Francisco Balderas Toledo. Madre fuerte y generosa de tu papá Pedro y sus nueve hermanos.',
          chain: ['Cata', 'Tu papá: Pedro (1921)', 'Tu abuela: Martina Arteaga (1894)'],
          story: [
            'Nacida el 6 de noviembre de 1894 en Chucándiro, hija de Félix Arteaga Amezcua y María Jesús Escutia Guillén, Martina se casó a los 17 años con tu abuelo Francisco el 2 de diciembre de 1911.',
            'El Censo de mayo de 1930 la muestra al frente del hogar en el Rancho de El Salto rodeada de sus hijos pequeños; en el acta de julio de 1961 de su hijo Jesús Jaime ya consta con respeto como finada.'
          ],
          highlights: [
            'Nacida el 6 de noviembre de 1894 en Chucándiro; casada el 2 de diciembre de 1911 con Francisco Balderas.',
            'Viva en el Censo de El Salto del 15 de mayo de 1930; ya había fallecido antes de julio de 1961.',
            'Su apellido Arteaga, de origen vasco, significa "el lugar de las encinas".'
          ],
          docs: [
            { asset: 'assets/rec_1894_martina_arteaga_baptism.jpg', label: 'Bautismo de tu abuela Martina (nov. 1894)' },
            { asset: 'assets/rec_1911_francisco_martina_marriage_investigation.jpg', label: 'Expediente matrimonial (11 nov. 1911)' },
            { asset: 'assets/rec_1930_census_el_salto_martina_sebastian.jpg', label: 'Censo de El Salto (1930 · Martina en casa)' },
            { asset: 'assets/place_gautegiz_arteaga_basque.jpg', label: 'Origen del apellido Arteaga: "lugar de las encinas"' }
          ]
        },
        {
          id: 'tio-abuelo-pedro',
          name: 'Tu tío abuelo Pedro Balderas Toledo',
          formalName: 'Pedro Balderas Toledo × María Gaona',
          relation: 'Hermano mayor de tu abuelo Francisco',
          dates: 'Nacido el 13 de marzo de 1890 – Fallecido antes de mayo de 1930',
          branch: 'balderas',
          badge: 'Acta firmada por Ascención Balderas',
          summary: 'Hermano mayor de tu abuelo Francisco. Su acta de nacimiento de 1890 fue firmada por su propio tío abuelo, el juez civil Ascención Balderas.',
          chain: ['Cata', 'Tu abuelo: Francisco', 'Su hermano: Pedro Balderas Toledo (1890)'],
          story: [
            'Nacido el 13 de marzo de 1890 en Chucándiro, su acta civil guarda un detalle precioso: quien la firmó como Juez del Registro Civil fue su propio pariente Ascención Balderas.',
            'En 1909 contrajo matrimonio en Chucándiro con María Gaona. Falleció joven, antes del Censo Nacional de mayo de 1930.'
          ],
          highlights: [
            'Nacido el 13 de marzo de 1890; acta civil firmada por el Juez Ascención Balderas.',
            'Casado en 1909 con María Gaona en Chucándiro.'
          ],
          docs: [
            { asset: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg', label: 'Acta de nacimiento firmada por el Juez Ascención (1890)' },
            { asset: 'assets/rec_1909_pedro_balderas_maria_gaona_marriage.jpg', label: 'Matrimonio con María Gaona (1909)' }
          ]
        },
        {
          id: 'tia-abuela-cleotilde',
          name: 'Tu tía abuela Cleotilde Balderas Toledo',
          formalName: 'Cleotilde Balderas Toledo × Martín Villaseñor',
          relation: 'Hermana de tu abuelo Francisco',
          dates: 'Rama en El Salto, Ciudad de México y Fresno, California',
          branch: 'balderas',
          badge: 'Fresno, CA y CDMX',
          summary: 'Hermana de tu abuelo Francisco; casada con Martín Villaseñor. Sus hijos llevaron la sangre de El Salto hasta la Ciudad de México y Fresno, California.',
          chain: ['Cata', 'Tu abuelo: Francisco', 'Su hermana: Cleotilde Balderas Toledo'],
          story: [
            'Cleotilde fue hija de tus bisabuelos Pedro Balderas González y María de Jesús Toledo Guzmán, y hermana de tu abuelo Francisco.',
            'Se casó con Martín Villaseñor y entre sus hijos confirmados en documentos están Camerino Villaseñor Balderas (1925–2001, quien vivió y formó familia en Fresno, California) y Serafín Villaseñor Balderas (~1921–1977, establecido en la Ciudad de México).'
          ],
          highlights: [
            'Hermana de tu abuelo Francisco Balderas Toledo; esposa de Martín Villaseñor.',
            'Hijos confirmados: Camerino Villaseñor Balderas (1925–2001, Fresno, CA) y Serafín Villaseñor Balderas (~1921–1977, CDMX).'
          ],
          docs: [
            { asset: 'assets/rec_1888_pedro_maria_jesus_toledo_marriage.jpg', label: 'Matrimonio de sus padres Pedro y María de Jesús (1888)' }
          ]
        },
        {
          id: 'hermanos-martina',
          name: 'Hermanos de tu abuela Martina: Juan, Lucía y Trinidad',
          formalName: 'Juan, Lucía y Trinidad Arteaga Escutia',
          relation: 'Tus tíos abuelos (rama Arteaga–Escutia)',
          dates: 'Finales del siglo XIX y principios del XX · Chucándiro y El Salto',
          branch: 'arteaga',
          badge: 'Rama Arteaga',
          summary: 'Los hermanos documentados de tu abuela Martina Arteaga Escutia, hijos también de Félix Arteaga Amezcua y María Jesús Escutia Guillén.',
          chain: ['Cata', 'Tu abuela: Martina Arteaga', 'Sus hermanos: Juan, Lucía y Trinidad'],
          story: [
            'Tu abuela Martina creció acompañada de sus hermanos Juan, Lucía y Trinidad Arteaga Escutia en las tierras altas entre Huaniqueo, Chucándiro y el Rancho de El Salto.',
            'Junto con sus padres Félix Arteaga y María Jesús Escutia, forman la rama verde de los encinos en tu árbol familiar.'
          ],
          highlights: [
            'Hijos de José Félix Arteaga Amezcua y María Jesús Escutia Guillén.',
            'Hermanos de tu abuela paterna Martina Arteaga Escutia.'
          ],
          docs: [
            { asset: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg', label: 'Matrimonio de sus padres Félix y María Jesús (1892)' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 5 — TUS BISABUELOS Y TATARABUELOS (1844–1917)
       ---------------------------------------------------------------------- */
    {
      id: 'bisabuelos',
      number: 'Capítulo 5',
      title: 'Tus Bisabuelos y Tatarabuelos',
      era: '1844 – 1917 · Chucándiro, Teremendo, Huaniqueo y Morelia',
      branch: 'balderas',
      defaultOpen: false,
      intro: 'Aquí aparecen dos joyas inolvidables: el árbol genealógico dibujado a pluma en 1888 para la boda de tus bisabuelos, y tu tío tatarabuelo Ascención Balderas — juez civil y agrimensor de la Hacienda de Chucándiro.',
      people: [
        {
          id: 'bisabuelos-pedro-toledo',
          name: 'Tus bisabuelos: Pedro Balderas González y María de Jesús Toledo',
          formalName: 'Pedro Balderas González (1868–1898) × María de Jesús Toledo Guzmán (ca. 1872–desp. 1911)',
          relation: 'Tus bisabuelos · Padres de tu abuelo Francisco',
          dates: 'Casados el 23 de julio de 1888 · Chucándiro',
          branch: 'balderas',
          badge: 'El Árbol Dibujado de 1888',
          summary: 'Para su boda en 1888 el sacerdote dibujó a mano un gran árbol genealógico de página a página. Desde ellos se abren los dos caminos: Balderas (Peribán) y Toledo (Ferreira 1701).',
          chain: ['Cata', 'Tu abuelo: Francisco (1891)', 'Tus bisabuelos: Pedro (1868) y María de Jesús Toledo'],
          story: [
            'Pedro Balderas González fue bautizado el 23 de octubre de 1868 en Chucándiro; María de Jesús Toledo Guzmán nació hacia 1872 en el cercano Rancho de Marijo. Cuando se casaron por la Iglesia el 23 de julio de 1888, por tener un parentesco lejano en común, el párroco Jesús Corona dibujó con tinta un hermoso árbol genealógico que hoy se conserva íntegro.',
            'Pedro falleció muy joven, el 13 de abril de 1898, a los 30 años, de dolor cólico en El Salto. María de Jesús crió sola con admirable entereza a sus hijos Pedro, Francisco (tu abuelo) y Cleotilde, y aún vivía para dar su bendición en las bodas de 1909 y 1911.'
          ],
          highlights: [
            'Pedro Balderas González: baut. 23 oct. 1868 – m. 13 abr. 1898 (30 años) en El Salto.',
            'María de Jesús Toledo Guzmán: n. ca. 1872 en Rancho de Marijo; viva en 1909 y 1911.',
            'Boda el 23 de julio de 1888 en Chucándiro con dispensa y árbol genealógico manuscrito.'
          ],
          docs: [
            { asset: 'assets/rec_1888_chucandiro_arbol_genealogico.jpg', label: 'Árbol genealógico dibujado a mano (1888)' },
            { asset: 'assets/rec_1888_pedro_maria_jesus_toledo_marriage.jpg', label: 'Acta matrimonial de Pedro y María de Jesús (1888)' },
            { asset: 'assets/rec_1898_pedro_balderas_el_salto_death.jpg', label: 'Acta de defunción de Pedro en El Salto (1898)' }
          ]
        },
        {
          id: 'bisabuelos-felix-escutia',
          name: 'Tus bisabuelos: Félix Arteaga y María Jesús Escutia',
          formalName: 'José Félix Arteaga Amezcua (1873–1917) × María Jesús Escutia Guillén',
          relation: 'Tus bisabuelos · Padres de tu abuela Martina',
          dates: 'Casados en 1892 · Huaniqueo y Chucándiro',
          branch: 'arteaga',
          badge: 'Rama Arteaga · 1892',
          summary: 'Padres de tu abuela Martina Arteaga Escutia. Se casaron por lo civil en Huaniqueo y por la Iglesia en Chucándiro en 1892, y vivieron en El Salto.',
          chain: ['Cata', 'Tu abuela: Martina Arteaga (1894)', 'Tus bisabuelos: Félix Arteaga y María Jesús Escutia'],
          story: [
            'José Félix Arteaga Amezcua fue bautizado el 18 de mayo de 1873 en San Nicolás Morelos, hijo de José Esteban Tomás Arteaga Aguilera y María Serapia Amezcua López. María Jesús Escutia Guillén era hija de Juan Escutia y Prisciliana Guillén.',
            'Se casaron por lo civil el 25 de agosto de 1892 en Huaniqueo y por la Iglesia el 26 de noviembre de ese año en Chucándiro. Félix falleció el 3 de mayo de 1917 en El Salto a los 45 años — exactamente cuatro años antes del día en que nació tu papá Pedro.'
          ],
          highlights: [
            'José Félix Arteaga Amezcua: baut. 18 mayo 1873 – m. 3 mayo 1917 en El Salto (45 años).',
            'Matrimonio civil el 25 ago. 1892 (Huaniqueo) y eclesiástico el 26 nov. 1892 (Chucándiro).',
            'Padres de tu abuela Martina, así como de Juan, Lucía y Trinidad Arteaga Escutia.'
          ],
          docs: [
            { asset: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg', label: 'Acta matrimonial de Félix y María Jesús (1892)' },
            { asset: 'assets/rec_1894_martina_arteaga_baptism.jpg', label: 'Bautismo de su hija Martina (1894)' }
          ]
        },
        {
          id: 'tatarabuelos-victor-jacoba',
          name: 'Tus tatarabuelos: Víctor Balderas y Jacoba González',
          formalName: 'José Víctor Feliciano Valderas Tovar (1844–1901) × María Jacoba González Ruíz (ca. 1847–antes 1888)',
          relation: 'Tus tatarabuelos · Padres de tu bisabuelo Pedro',
          dates: 'Bautizado el 20 de octubre de 1844 · Teremendo – 1901 · Morelia',
          branch: 'balderas',
          badge: 'Firmaba "Bitor Balderas"',
          summary: 'Bautizado junto a La Alberca de Teremendo en 1844, Víctor trajo el apellido Balderas a El Salto y dejó su propia firma entrañable: "Bitor Balderas".',
          chain: ['Cata', 'Tu bisabuelo: Pedro (1868)', 'Tus tatarabuelos: Víctor Balderas (1844) y Jacoba'],
          story: [
            'Nacido en el Rancho de Araceo y bautizado el 20 de octubre de 1844 en la parroquia de Teremendo — a pocos kilómetros de El Salto, junto al cráter verde esmeralda de La Alberca — Víctor fue el eslabón que trajo el apellido Balderas a las tierras de Chucándiro.',
            'El 15 de mayo de 1863 se casó en Chucándiro con María Jacoba González Ruíz (originaria de El Salto), dejando su firma autógrafa como "Bitor Balderas". Tras vivir sus primeros años en Aracurio/Teremendo (1864), ya estaban asentados en El Salto para 1882. Víctor falleció el 27 de diciembre de 1901 en el Hospital General de Morelia.'
          ],
          highlights: [
            'Bautizado el 20 de octubre de 1844 en Teremendo; casado el 15 de mayo de 1863 con María Jacoba González Ruíz.',
            'En 1864 vivían en Teremendo; para 1882 ya estaban asentados en El Salto, Chucándiro.',
            'Fallecido el 27 de diciembre de 1901 en Morelia.'
          ],
          docs: [
            { asset: 'assets/rec_1844_victor_valderas_teremendo_baptism.jpg', label: 'Bautismo de Víctor en Teremendo (20 oct. 1844)' },
            { asset: 'assets/rec_1863_victor_jacoba_dispensation_tree.jpg', label: 'Dispensa, árbol y firma "Bitor Balderas" (1863)' },
            { asset: 'assets/rec_1864_teremendo_balderas_gonzalez_baptism.jpg', label: 'Bautismo de su hija Concepción en Teremendo (1864)' },
            { asset: 'assets/rec_1882_chucandiro_concepcion_burial.jpg', label: 'Asentamiento en El Salto, Chucándiro (1882)' },
            { asset: 'assets/rec_1901_victor_balderas_morelia_death.jpg', label: 'Acta de defunción de Víctor en Morelia (1901)' }
          ]
        },
        {
          id: 'tio-tatarabuelo-ascencion',
          name: 'Tu tío tatarabuelo: Ascención Balderas Tovar',
          formalName: 'Ascención ("Ascencio") Balderas Tovar × Antonia Caballero',
          relation: 'Tu tío tatarabuelo · Hermano de Víctor Balderas',
          dates: 'ca. 1846 – 6 de agosto de 1906 · Chucándiro y Morelia',
          branch: 'balderas',
          badge: 'Juez 1890 · Agrimensor 1892',
          summary: 'Juez del Registro Civil de Chucándiro en 1890 y perito agrimensor oficial en 1892 que trazó el plano de la Hacienda de Chucándiro — ¡97 años antes de que Vicky se titulara ingeniera!',
          chain: ['Cata', 'Tu tatarabuelo: Víctor (1844)', 'Su hermano: Ascención Balderas (Juez y Agrimensor)'],
          story: [
            'Hermano de tu tatarabuelo Víctor, Ascención Balderas Tovar (casado con Antonia Caballero) aparece tanto en los archivos civiles de Chucándiro como en la tesis histórica de la UMSNH sobre la Hacienda de Chucándiro.',
            'En marzo de 1890 firmó como Juez del Registro Civil el acta de nacimiento de su sobrino nieto Pedro Balderas Toledo. Y el 29 de octubre de 1892 actuó como perito agrimensor oficial, midiendo una línea de doce mil metros para levantar el plano topográfico de la partición de la Hacienda de Chucándiro. Noventa y siete años después, tu hermana Vicky se titularía ingeniera química en esa misma Universidad Michoacana.'
          ],
          highlights: [
            'Arrendatario en la Hacienda de Chucándiro (1885–1892), citado en investigación histórica de la UMSNH.',
            'Juez del Registro Civil de Chucándiro en marzo de 1890 (firmó el acta de Pedro Balderas Toledo).',
            'Perito agrimensor oficial el 29 de octubre de 1892; fallecido en Morelia el 6 de agosto de 1906.'
          ],
          docs: [
            { asset: 'assets/rec_1890_pedro_balderas_toledo_birth_juez_ascencion.jpg', label: 'Firma de Ascención como Juez de Chucándiro (1890)' },
            { asset: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg', label: 'Plano histórico de la Hacienda de Chucándiro' }
          ]
        },
        {
          id: 'tatarabuelos-otros',
          name: 'Tus otros tatarabuelos en Chucándiro y Huaniqueo',
          formalName: 'Toledo–Guzmán · Arteaga–Amezcua · Escutia–Guillén',
          relation: 'Tus tatarabuelos maternos de Francisco y de Martina',
          dates: 'Casados entre 1868 y 1872 · Michoacán',
          branch: 'toledo_cuitzeo',
          badge: 'Tres parejas verificadas',
          summary: 'Severiano Toledo Ruíz × María Amada Guzmán (1869, Rancho de Marijo), José Esteban Tomás Arteaga × María Serapia Amezcua (1868), y Juan Escutia × Prisciliana Guillén (1872, Huaniqueo).',
          chain: ['Cata', 'Tus bisabuelos (1888 y 1892)', 'Sus padres en Chucándiro y Huaniqueo (1868–1872)'],
          story: [
            'Por el lado de tu bisabuela María de Jesús Toledo, sus padres fueron Severiano Toledo Ruíz y María Amada Guzmán, casados el 27 de enero de 1869 en Chucándiro (vecinos del Rancho de Marijo). Es precisamente a través de Severiano Toledo como llegamos al milagro de 1701 en el Lago de Cuitzeo.',
            'Por el lado de tu abuela Martina Arteaga, sus abuelos fueron José Esteban Tomás Arteaga Aguilera (fallecido el 27 de noviembre de 1904 en Chucándiro) y María Serapia Amezcua López (casados en 1868), junto con Juan Escutia y Prisciliana Guillén (casados el 23 de junio de 1872 en Huaniqueo).'
          ],
          highlights: [
            'Severiano Toledo Ruíz × María Amada Guzmán: casados el 27 de enero de 1869 en Chucándiro (puente hacia Santa Ana Maya 1701).',
            'José Esteban Tomás Arteaga Aguilera × María Serapia Amezcua López: casados en 1868 en Chucándiro.',
            'Juan Escutia × Prisciliana Guillén: casados el 23 de junio de 1872 en Huaniqueo.'
          ],
          docs: [
            { asset: 'assets/rec_1888_chucandiro_arbol_genealogico.jpg', label: 'Árbol de 1888 que documenta a Severiano Toledo' },
            { asset: 'assets/rec_1892_felix_arteaga_escutia_huaniqueo.jpg', label: 'Acta de 1892 con las familias Arteaga y Escutia' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 6 — MICHOACÁN ANTIGUO Y EL MILAGRO FERREIRA DE 1701
       ---------------------------------------------------------------------- */
    {
      id: 'michoacan',
      number: 'Capítulo 6',
      title: 'Michoacán Antiguo — Peribán, Teremendo y El Milagro Ferreira de 1701',
      era: '1640 – 1862 · Teremendo, Peribán, Chucándiro, Yuriria y Santa Ana Maya',
      branch: 'toledo_cuitzeo',
      defaultOpen: false,
      intro: 'Dos grandes revelaciones en este capítulo: el origen del apellido Balderas en Peribán (donde los libros dicen "Español") y el descubrimiento más asombroso de todos — tu octava abuela María de Guadalupe Ferreira, bautizada junto al Lago de Cuitzeo en 1701.',
      people: [
        {
          id: 'julio-valderas',
          name: 'Tus cuartos abuelos: Don Julio Valderas y Francisca Tovar',
          formalName: 'Don Julio Valderas Oregel (m. 1862) × María Francisca Tovar López (ca. 1812–1854)',
          relation: 'Tus 4.os abuelos · Padres de Víctor y Ascención',
          dates: 'Casados el 16 de abril de 1836 · Teremendo',
          branch: 'balderas',
          badge: 'Teremendo · 1836',
          summary: 'Los libros parroquiales de Teremendo lo llaman con respeto "Don Julio Valderas". Él y Francisca Tovar fueron padres de cinco varones, entre ellos Víctor y Ascención.',
          chain: ['Cata', 'Víctor Balderas (1844)', 'Tus 4.os abuelos: Don Julio Valderas y Francisca Tovar'],
          story: [
            'Casados el 16 de abril de 1836 en Teremendo, Don Julio Valderas (también escrito Vanderas) y María Francisca Tovar López tuvieron cinco hijos varones confirmados: Gregorio (1837), Víctor (1844, tu tatarabuelo), Ascención (~1846, el juez y agrimensor), José Amado Juan (1846) y José Crisóstomo (1849).',
            'Francisca fue sepultada el 17 de abril de 1854 a los 42 años, y Don Julio fue sepultado el 22 de mayo de 1862 en Teremendo tras morir de tifo en Tecacho.'
          ],
          highlights: [
            'Casados el 16 de abril de 1836 en Teremendo.',
            'Padres de Víctor (1844) y Ascención (~1846) Balderas Tovar.',
            'Don Julio fue sepultado el 22 de mayo de 1862 en Teremendo.'
          ],
          docs: [
            { asset: 'assets/rec_1836_julio_valderas_tovar_marriage.jpg', label: 'Matrimonio de Don Julio Valderas y Francisca Tovar (1836)' },
            { asset: 'assets/place_alberca_teremendo.jpg', label: 'La Alberca de Teremendo, Michoacán' }
          ]
        },
        {
          id: 'jose-luis-periban',
          name: 'Tus quintos abuelos: José Luis Balderas y Margarita Oregel',
          formalName: 'José Luis Balderas Rosales (ca. 1779) × María Margarita Oregel González (baut. 1788)',
          relation: 'Tus 5.os abuelos · El rastro hacia Peribán y "Español"',
          dates: 'Diligencias de 1814 y boda el 11 de enero de 1815 · Teremendo',
          branch: 'balderas',
          badge: 'Peribán · "Español" (1814)',
          summary: 'En 1814 declaró ante el sacerdote ser "Español originario de Peribán y vecino de Araceo" — la clave verdadera detrás de la memoria familiar de origen español.',
          chain: ['Cata', 'Don Julio Valderas', 'Tus 5.os abuelos: José Luis Balderas (~1779 · Peribán)'],
          story: [
            'Nacido alrededor de 1779, José Luis Balderas (Valderas) Rosales se casó por primera vez en 1803 y en segundas nupcias el 11 de enero de 1815 en Teremendo con María Margarita Oregel González (bautizada el 13 de junio de 1788 en Teremendo).',
            'En las diligencias matrimoniales de 1814 declaró textualmente ser "Español originario de Peribán y vecino de Araceo". Ese hallazgo aclara con honestidad la antigua tradición oral de tu familia: en la Nueva España, tus antepasados Balderas eran registrados generación tras generación como españoles (criollos), llevando el nombre de la antigua villa de Valderas en León, España.'
          ],
          highlights: [
            'Declaró en 1814 ser "Español originario de Peribán y vecino de Araceo".',
            'Casado en 1803 y el 11 de enero de 1815 con María Margarita Oregel González en Teremendo.',
            'Hijo de José Francisco Balderas y María Dolores Rosales.'
          ],
          docs: [
            { asset: 'assets/rec_1815_jose_luis_balderas_oregel_teremendo.jpg', label: 'Matrimonio de José Luis Balderas y Margarita Oregel (1815)' },
            { asset: 'assets/rec_1803_jose_luis_valderas_teremendo.jpg', label: 'Primer matrimonio de José Luis en Teremendo (1803)' },
            { asset: 'assets/place_valderas_leon_spain.jpg', label: 'Villa histórica de Valderas, León, España' }
          ]
        },
        {
          id: 'jose-francisco-balderas',
          name: 'Tus sextos abuelos: José Francisco Balderas y Dolores Rosales',
          formalName: 'José Francisco Balderas × María Dolores Rosales',
          relation: 'Tus 6.os abuelos · Raíz directa Balderas en Peribán',
          dates: 'Siglo XVIII · Peribán, Michoacán (fallecidos antes de 1803 y 1815)',
          branch: 'balderas',
          badge: 'Línea directa Balderas',
          summary: 'Padres de José Luis Balderas Rosales, confirmados en las actas de Teremendo de 1803, 1814 y 1815 — hasta donde hoy alcanzan los libros digitalizados de la rama masculina Balderas.',
          chain: ['Cata', 'José Luis Balderas (~1779)', 'Tus 6.os abuelos: José Francisco Balderas y Dolores Rosales'],
          story: [
            'En las actas matrimoniales de Teremendo de 1803, 1814 y 1815, José Luis nombró con claridad a sus padres: José Francisco Balderas (ya fallecido antes de agosto de 1803) y María Dolores Rosales (fallecida antes de enero de 1815).',
            'Como los libros parroquiales de Peribán anteriores a 1850 no han sido digitalizados todavía, ellos representan hoy el horizonte documentado de la línea paterna directa Balderas.'
          ],
          highlights: [
            'Confirmados en tres expedientes matrimoniales de Teremendo (1803, 1814 y 1815).',
            'Rama originaria de Peribán, en las faldas del Pico de Tancítaro.'
          ],
          docs: [
            { asset: 'assets/rec_1815_jose_luis_balderas_oregel_teremendo.jpg', label: 'Acta de 1815 donde constan José Francisco y Dolores' }
          ]
        },
        {
          id: 'ramas-tovar-oregel-arteaga',
          name: 'Ramas coloniales en Michoacán: Tovar–Blanquete, Oregel y Arteaga',
          formalName: 'Tovar–Blanquete (1640s) · Oregel (1720s) · Arteaga (1740s)',
          relation: 'Tus ancestros en la sierra y valles de Michoacán',
          dates: '1640s – 1780s · Teremendo, Huaniqueo y Chucándiro',
          branch: 'arteaga',
          badge: 'Siglos XVII–XVIII',
          summary: 'Otras tres familias profundamente arraigadas en Michoacán: los Tovar–Blanquete (1640s), los Oregel de Teremendo (1720s) y los Arteaga de Huaniqueo y Chucándiro (1740s).',
          chain: ['Cata', 'Tus ramas de Michoacán', 'Tovar–Blanquete (1640s) · Oregel (1720s) · Arteaga (1740s)'],
          story: [
            'Por el lado de María Francisca Tovar, las raíces de la familia Tovar–Blanquete se hunden en Michoacán hasta la década de 1640.',
            'Por el lado de Margarita Oregel, sus padres Don José Antonio Paulino Oregel y María Antonia Agustina González continúan la estirpe Oregel documentada en Teremendo desde la década de 1720. Y por el lado de tu abuela Martina, los Arteaga habitan la sierra entre Huaniqueo y Chucándiro desde la década de 1740.'
          ],
          highlights: [
            'Familia Tovar–Blanquete: rastreada en Michoacán desde la década de 1640.',
            'Familia Oregel: asentada en Teremendo desde la década de 1720.',
            'Familia Arteaga: documentada en Huaniqueo y Chucándiro desde la década de 1740.'
          ],
          docs: [
            { asset: 'assets/rec_1836_julio_valderas_tovar_marriage.jpg', label: 'Vínculo Tovar en Teremendo (1836)' },
            { asset: 'assets/place_gautegiz_arteaga_basque.jpg', label: 'Arteaga: el lugar de las encinas' }
          ]
        },
        {
          id: 'puente-toledo-villagomez',
          name: 'El puente del Lago de Cuitzeo (4.º a 7.º abuelos)',
          formalName: 'Toledo Chávez (1821) ← Chávez Villagómez (1807) ← Villagómez Núñez (1775) ← Villagómez Ferrería (1750)',
          relation: 'Tus 4.os a 7.os abuelos · Puente paso a paso hacia 1701',
          dates: '1750 – 1878 · Chucándiro y Yuriria',
          branch: 'toledo_cuitzeo',
          badge: '4 generaciones verificadas',
          summary: 'Cuatro generaciones ininterrumpidas de actas matrimoniales que conectan a tu bisabuela María de Jesús Toledo (1888) directamente con Santa Ana Maya (1701).',
          chain: ['Cata', 'Tu bisabuela: María de Jesús Toledo', '4 generaciones: Toledo · Chávez · Villagómez (1750–1869)'],
          story: [
            'Para que nunca se pierda el hilo entre 1888 y 1701, cada eslabón cuenta con su propia acta parroquial original:',
            '4.º abuelo: José Mariano Toledo Chávez (1821–1878), casado en 1842 con María Teodora Ruíz Farfán (padres de Severiano Toledo). 5.ª abuela: María Josefa Chávez Villagómez, casada el 15 de enero de 1807 en Chucándiro con José Antonio Toledo Prado.',
            '6.ª abuela: María Anna de Villagómez Núñez, casada el 4 de mayo de 1775 en Chucándiro con José Luis de Chávez. 7.º abuelo: Antonio Joaquín de Villagómez Ferrería, casado en abril de 1750 en Yuriria con María Antonia Núñez Guzmán — hijo de María de Guadalupe Ferreira Calderón.'
          ],
          highlights: [
            '1842: José Mariano Toledo Chávez × María Teodora Ruíz Farfán (tus 4.os abuelos).',
            '15 ene. 1807 (Chucándiro): María Josefa Chávez Villagómez × José Antonio Toledo Prado (tus 5.os abuelos).',
            '4 mayo 1775 (Chucándiro): María Anna de Villagómez Núñez × José Luis de Chávez (tus 6.os abuelos).',
            'Abril 1750 (Yuriria): Antonio Joaquín de Villagómez Ferrería × María Antonia Núñez Guzmán (tus 7.os abuelos).'
          ],
          docs: [
            { asset: 'assets/rec_1807_toledo_chavez_chucandiro.jpg', label: 'Matrimonio Toledo–Chávez en Chucándiro (1807)' },
            { asset: 'assets/rec_1775_chavez_villagomez_chucandiro.jpg', label: 'Matrimonio Chávez–Villagómez en Chucándiro (1775)' },
            { asset: 'assets/rec_1750_yuriria_villagomez_ferreira.jpg', label: 'Matrimonio Villagómez Ferrería en Yuriria (1750)' },
            { asset: 'assets/rec_1716_juan_toledo_antonia_rincon_huandacareo.jpg', label: 'Rama Toledo–Chávez en Huandacareo (1716)' }
          ]
        },
        {
          id: 'maria-guadalupe-ferreira',
          name: 'El Milagro de 1701: María de Guadalupe Ferreira Calderón',
          formalName: 'María de Guadalupe Ferreira Calderón × Gabriel de Villagómez Mejía',
          relation: 'Tu 8.ª abuela (nueve generaciones antes que tú)',
          dates: 'Nacida el 25 nov. 1701 · Bautizada el 1 dic. 1701 · Santa Ana Maya',
          branch: 'toledo_cuitzeo',
          badge: 'Ferreira en 1701 · ¡292 años antes!',
          summary: 'La gran sorpresa de tu historia: 292 años antes de que Vicky se casara con Frank Ferreira en 1993, tu propia octava abuela ya llevaba el apellido Ferreira a orillas del Lago de Cuitzeo.',
          chain: ['Cata', 'Tu bisabuela: María de Jesús Toledo', 'Tu 8.ª abuela: María de Guadalupe Ferreira (1701)'],
          story: [
            'Apenas al otro lado del Lago de Cuitzeo frente a Chucándiro se encuentra Santa Ana Maya (Sitquije, "Tierra Fértil"). Allí, el 1 de diciembre de 1701, Fray Rodrigo Vásquez bautizó a una niña de seis días de nacida llamada María de Guadalupe Ferreira Calderón, hija legítima de Adriano Ferreyra y Catharina Calderón, Españoles del Puesto del Zapote, apadrinada por Doña Josepha de Ávalos.',
            'El 2 de febrero de 1718, María de Guadalupe se casó con Gabriel de Villagómez Mejía — iniciando la línea ininterrumpida que baja hasta tu bisabuela María de Jesús Toledo, tu abuelo Francisco, tu papá Pedro, tu hermana Vicky y tú.'
          ],
          highlights: [
            'Nacida el 25 de noviembre de 1701 en Puesto del Zapote; bautizada el 1 de diciembre de 1701 en Santa Ana Maya.',
            'Casada el 2 de febrero de 1718 con Gabriel de Villagómez Mejía.',
            'Tu 8.ª abuela directa — demostrando con tinta original que el apellido Ferreira ya vivía en tu sangre en 1701.'
          ],
          docs: [
            { asset: 'assets/rec_1701_maria_guadalupe_ferreira_baptism.jpg', label: 'Bautismo original de María de Guadalupe Ferreira (1 dic. 1701)' },
            { asset: 'assets/rec_1718_villagomez_ferreira_marriage.jpg', label: 'Matrimonio Villagómez–Ferreira (2 feb. 1718)' },
            { asset: 'assets/place_lake_cuitzeo_michoacan.jpg', label: 'El Lago de Cuitzeo, Michoacán' },
            { asset: 'assets/place_cuitzeo_augustinian_convent.jpg', label: 'Convento Agustino de Cuitzeo' }
          ]
        },
        {
          id: 'adriano-ferreyra',
          name: 'Tus novenos abuelos: Adriano de Ferreyra y Catharina Calderón',
          formalName: 'Adriano de Ferreyra (ca. 1673–desp. 1717) × Catharina Calderón de Arroyo (ca. 1678–antes 1717)',
          relation: 'Tus 9.os abuelos · Padres de María de Guadalupe Ferreira',
          dates: 'Firma original en tinta del 10 de julio de 1717 · Santa Ana Maya',
          branch: 'toledo_cuitzeo',
          badge: 'Firma original de 1717',
          summary: 'Español vecino de Santa Ana Maya. En 1717 estampó con pulso firme su firma "Adriano de Ferreyra" y nos reveló el nombre de sus propios padres.',
          chain: ['Cata', 'María de Guadalupe Ferreira (1701)', 'Tus 9.os abuelos: Adriano de Ferreyra (firma 1717)'],
          story: [
            'Nacido alrededor de 1673 o 1674, Adriano de Ferreyra vivía en Santa Ana Maya junto a su esposa Catharina Calderón de Arroyo. En la partida bautismal de 1701 ambos figuran como Españoles del Puesto del Zapote.',
            'El 10 de julio de 1717, ya viudo de Catharina, Adriano compareció ante la parroquia de Santa Ana Maya, declaró ser hijo legítimo de Joseph de Ferreyra y María Meléndez, y cerró su testimonio con una firma elegante y nítida que todavía podemos ver hoy.'
          ],
          highlights: [
            'Nacido ca. 1673/74; "Español, vecino del Pueblo de Santa Ana Maya".',
            'Firma manuscrita original del 10 de julio de 1717 en Santa Ana Maya.',
            'A través de su esposa Catharina Calderón de Arroyo la línea sube hacia Yuriria (1677), Sierra de Pinos (1647) y Lagos (1585).'
          ],
          docs: [
            { asset: 'assets/rec_1717_adriano_ferreyra_signature.jpg', label: 'Firma original de Adriano de Ferreyra (10 jul. 1717)' },
            { asset: 'assets/rec_1701_maria_guadalupe_ferreira_baptism.jpg', label: 'Bautismo de su hija María de Guadalupe (1701)' }
          ]
        },
        {
          id: 'joseph-ferreyra',
          name: 'Tus décimos abuelos: Joseph de Ferreyra y María Meléndez',
          formalName: 'Joseph de Ferreyra (ca. 1645) × María Meléndez',
          relation: 'Tus 10.os abuelos · Padres de Adriano de Ferreyra',
          dates: 'Mediados del siglo XVII (ca. 1645) · Michoacán',
          branch: 'toledo_cuitzeo',
          badge: 'Declarados en 1717',
          summary: 'Los ancestros más antiguos con el apellido Ferreyra confirmados en tu árbol: declarados por su hijo Adriano bajo juramento en julio de 1717.',
          chain: ['Cata', 'Adriano de Ferreyra (1717)', 'Tus 10.os abuelos: Joseph de Ferreyra (~1645) y María Meléndez'],
          story: [
            'Gracias a la declaración firmada por su hijo Adriano de Ferreyra el 10 de julio de 1717 en Santa Ana Maya, conocemos con certeza a esta pareja de mediados del siglo XVII: Joseph de Ferreyra y María Meléndez.',
            'Ellos llevan el apellido Ferreira en tu sangre michoacana tres siglos y medio atrás desde nuestros días.'
          ],
          highlights: [
            'Declarados como padres legítimos por Adriano de Ferreyra en su firma original de 1717.',
            'Tus 10.os abuelos por la rama del Lago de Cuitzeo.'
          ],
          docs: [
            { asset: 'assets/rec_1717_adriano_ferreyra_signature.jpg', label: 'Declaración de 1717 que nombra a Joseph y María' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 7 — LAS RAÍCES MÁS ANTIGUAS (1530s–1686)
       ---------------------------------------------------------------------- */
    {
      id: 'origen',
      number: 'Capítulo 7',
      title: 'Las Raíces Más Antiguas',
      era: '1530s – 1686 · Salvatierra, Yuriria, Sierra de Pinos y Santa María de los Lagos',
      branch: 'toledo_cuitzeo',
      defaultOpen: false,
      intro: 'Siguiendo hacia atrás a la familia de Catharina Calderón y de Gabriel de Villagómez, las actas nos llevan de Salvatierra y Yuriria hasta Sierra de Pinos y al documento más antiguo que aún sobrevive de tu sangre: una página escrita a mano el 24 de noviembre de 1585.',
      people: [
        {
          id: 'pedro-villagomez-1686',
          name: 'Pedro de Villagómez y Gerónima de Frías / Mexía',
          formalName: 'Pedro de Villagómez × Gerónima de Frías (Mexía)',
          relation: 'Tus 9.os abuelos · Padres de Gabriel de Villagómez (esposo de María de Guadalupe Ferreira)',
          dates: 'Casados el 20 de febrero de 1686 · Salvatierra',
          branch: 'toledo_cuitzeo',
          badge: 'Salvatierra · 1686',
          summary: 'Treinta y dos años antes de la boda de su hijo Gabriel con María de Guadalupe Ferreira, contrajeron matrimonio en San Nicolás de los Agustinos, Salvatierra.',
          chain: ['Cata', 'María de Guadalupe Ferreira (1701)', 'Sus suegros: Pedro de Villagómez y Gerónima (1686)'],
          story: [
            'El 20 de febrero de 1686, en la doctrina agustina de San Nicolás (jurisdicción de Salvatierra, justo al norte del Lago de Cuitzeo), Fray Gerónimo Hurtado casó a Pedro de Villagómez — hijo legítimo de Gabriel de Villagómez y María de Villavicencio — con Gerónima de Frías / Mexía, hija de Nicolás Megía y Augustina de Frías.',
            'Su hijo Gabriel de Villagómez se casaría en 1718 con tu octava abuela María de Guadalupe Ferreira Calderón.'
          ],
          highlights: [
            'Casados el 20 de febrero de 1686 en San Nicolás de los Agustinos, Salvatierra.',
            'Nombra a una generación anterior más: Gabriel de Villagómez × María de Villavicencio y Nicolás Megía × Augustina de Frías.'
          ],
          docs: [
            { asset: 'assets/rec_1686_pedro_villagomez_geronima_salvatierra.jpg', label: 'Acta matrimonial en Salvatierra (20 feb. 1686)' }
          ]
        },
        {
          id: 'calderon-arroyo-1677',
          name: 'Tus décimos abuelos: Diego Calderón y Luisa de Arroyo',
          formalName: 'Diego Calderón × Luisa de Arroyo y Quesada',
          relation: 'Tus 10.os abuelos · Padres de Catharina Calderón de Arroyo',
          dates: 'Casados el 28 de febrero de 1677 · Yuriria',
          branch: 'toledo_cuitzeo',
          badge: 'Yuriria · 1677',
          summary: 'Casados en el majestuoso pueblo antiguo de Yuriria, justo al norte del Lago de Cuitzeo, tienden el puente hacia Sierra de Pinos y Santa María de los Lagos.',
          chain: ['Cata', 'Catharina Calderón', 'Tus 10.os abuelos: Diego Calderón y Luisa de Arroyo (1677)'],
          story: [
            'El 28 de febrero de 1677, en la parroquia de San Pablo de Yuriria, Fray Francisco de Acosta casó a Diego Calderón (Español, hijo de Diego Calderón y Ana Vargas, de Salvatierra) con Luisa de Arroyo y Quesada, hija legítima de Jerónimo de Arroyo e Isabel de Quesada.',
            'A través de esta boda queda tendido el puente documental entre Santa Ana Maya (1701) y las fronteras antiguas de Zacatecas y Jalisco.'
          ],
          highlights: [
            'Casados el 28 de febrero de 1677 en Yuriria, Guanajuato/Michoacán.',
            'El acta nombra expresamente a los padres de Luisa: Jerónimo de Arroyo e Isabel de Quesada.'
          ],
          docs: [
            { asset: 'assets/rec_1677_diego_calderon_luisa_arroyo_yuriria.jpg', label: 'Matrimonio Calderón–Arroyo en Yuriria (28 feb. 1677)' }
          ]
        },
        {
          id: 'arroyo-avalos-1647',
          name: 'Tus undécimos y duodécimos abuelos: Arroyo, Ávalos y Quesada',
          formalName: 'Jerónimo de Arroyo × Isabel de Ávalos (1647) ← Gaspar de Ávalos y Orozco × Doña Luisa Díaz de Quezada',
          relation: 'Tus 11.os y 12.os abuelos · Sierra de Pinos y Huaniqueo',
          dates: 'Diligencias 1646 y boda el 3 de enero de 1647 · Sierra de Pinos, Zacatecas',
          branch: 'toledo_cuitzeo',
          badge: 'Sierra de Pinos · 1647',
          summary: 'Casados en La Sauceda, Sierra de Pinos, ante la presencia del padre de la novia, Gaspar de Ávalos y Orozco — quien más tarde viviría en Huaniqueo, Michoacán (1660).',
          chain: ['Cata', 'Yuriria (1677)', 'Tus 11.os abuelos: Jerónimo de Arroyo e Isabel de Ávalos (1647)'],
          story: [
            'Una generación antes de Yuriria, Jerónimo de Arroyo e Isabel de Ávalos y Díaz de Quezada realizaron sus diligencias en 1646 y celebraron su matrimonio el 3 de enero de 1647 en La Sauceda, San Matías, Sierra de Pinos, Zacatecas.',
            'La boda fue presenciada por el padre de la novia, tu duodécimo abuelo Gaspar de Ávalos y Orozco (~1600–1689, esposo de Doña Luisa Díaz de Quezada), cuya vida unió Santa María de los Lagos, Sierra de Pinos y, para 1660, Huaniqueo — la misma región michoacana donde siglos después vivirían tus abuelos.'
          ],
          highlights: [
            'Tus 11.os abuelos: Jerónimo de Arroyo × Isabel de Ávalos y Díaz de Quezada (boda el 3 de enero de 1647 en Sierra de Pinos).',
            'Tus 12.os abuelos: Gaspar de Ávalos y Orozco (~1600–1689) × Doña Luisa Díaz de Quezada (radicado en Huaniqueo en 1660).'
          ],
          docs: [
            { asset: 'assets/rec_1677_diego_calderon_luisa_arroyo_yuriria.jpg', label: 'Acta de 1677 que nombra a Jerónimo e Isabel' },
            { asset: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg', label: 'Tinta de 1585 de sus abuelos en Lagos' }
          ]
        },
        {
          id: 'quesada-bautista-1585',
          name: 'Tus decimoterceros abuelos: Alférez Alonso de Quesada y Juana Bautista',
          formalName: 'Alférez Alonso de Quesada ("el viejo") × Juana Bautista',
          relation: 'Tus 13.os abuelos · La página más antigua de tu sangre (1585)',
          dates: 'Casados el 24 de noviembre de 1585 · Lagos · "Matóle un rayo" (1629)',
          branch: 'toledo_cuitzeo',
          badge: '441 años de tinta viva · 1585',
          summary: 'Casados hace 441 años en Santa María de los Lagos. Cuarenta y cuatro años después, el sacerdote anotó tres palabras inolvidables junto a su nombre: "Matóle un rayo".',
          chain: ['Cata', 'Yuriria (1677) · Pinos (1647)', 'Tus 13.os abuelos: Alonso de Quesada y Juana Bautista (1585)'],
          story: [
            'El 24 de noviembre de 1585 — apenas veintidós años después de fundarse la villa de Santa María de los Lagos (hoy Lagos de Moreno, Jalisco) — el sacerdote Tomás Ruiz escribió con tinta ferrogálica el matrimonio del Alférez Alonso de Quesada y Juana Bautista. Es el documento original más antiguo que aún sobrevive de toda tu familia.',
            'Cuarenta y cuatro años más tarde, el 11 de junio de 1629, el libro de entierros de Lagos registró su partida con tres palabras que conmueven hasta hoy: "Matóle un rayo".',
            'Nota histórica honesta: reconocidos historiadores de la Nueva Galicia investigan si el Alférez Alonso de Quesada descendía de la estirpe de Doña Marina (La Malinche) y Juan Jaramillo. Es una hipótesis seria y respetada que los especialistas siguen estudiando, y aquí la compartimos con transparencia, sin darla por cien por ciento probada.'
          ],
          highlights: [
            'Casados el 24 de noviembre de 1585 en Santa María de los Lagos (tinta original de 441 años).',
            'Alonso de Quesada falleció el 11 de junio de 1629 ("Matóle un rayo", sepultado el 12 de junio en Lagos).',
            'Nota honesta: la posible conexión con la descendencia de Doña Marina (La Malinche) es una hipótesis historiográfica seria en estudio, no un hecho dado por 100% probado.'
          ],
          docs: [
            { asset: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg', label: 'Acta matrimonial original de 1585 (441 años)' }
          ]
        },
        {
          id: 'toribio-isabel-1565',
          name: 'Tus decimocuartos abuelos: Toribio Hernández de Arellano y Doña Isabel Hurtado de Mendoza',
          formalName: 'Toribio Hernández de Arellano (ca. 1530–1599) × Doña Isabel Hurtado de Mendoza',
          relation: 'Tus 14.os abuelos · Pioneros de Santa María de los Lagos (1565)',
          dates: 'Nacidos ca. 1530s · Pioneros en Lagos desde 1565',
          branch: 'toledo_cuitzeo',
          badge: 'Pioneros · 1565',
          summary: 'Padres de Juana Bautista. Llegaron como pobladores pioneros a Santa María de los Lagos en 1565, apenas dos años después de fundarse la villa en 1563.',
          chain: ['Cata', 'Alonso de Quesada y Juana Bautista (1585)', 'Tus 14.os abuelos: Toribio Hernández e Isabel (1565)'],
          story: [
            'Toribio Hernández de Arellano (nacido hacia 1530 y fallecido en 1599) y Doña Isabel Hurtado de Mendoza fueron padres de Juana Bautista y pioneros propietarios en Santa María de los Lagos desde 1565, tan solo dos años después de la fundación de la villa en 1563.',
            'Con rigor histórico, aquí conservamos únicamente los hechos confirmados en la documentación colonial de Nueva Galicia, dejando fuera mitos antiguos sin respaldo documental.'
          ],
          highlights: [
            'Pobladores pioneros de Santa María de los Lagos documentados desde 1565 (fundada en 1563).',
            'Padres de Juana Bautista (casada en 1585 con el Alférez Alonso de Quesada).',
            'Constituyen hoy el horizonte más antiguo verificado en la historia de tu sangre.'
          ],
          docs: [
            { asset: 'assets/rec_1585_alonso_quesada_juana_bautista_lagos.jpg', label: 'Acta de boda de su hija Juana Bautista (1585)' }
          ]
        }
      ]
    },

    /* ----------------------------------------------------------------------
       CAPÍTULO 8 — RAMA MAMÁ ARTEMIA · SÁNCHEZ, PADILLA, BATALLA Y 1595
       ---------------------------------------------------------------------- */
    {
      id: 'artemia',
      number: 'Capítulo 8',
      title: 'Rama Mamá Artemia · Sánchez, Padilla, Batalla y 1595',
      era: '1595 – 1967 · El Salto, Chucándiro, Morelia, Silao, Marfil y la Valladolid de 1595',
      branch: 'artemia',
      defaultOpen: false,
      intro: 'Ahora recorremos paso a paso el árbol completo de tu mamá Artemia Sánchez Padilla: desde tus abuelos Graciano y Catalina —de quien llevas el nombre— y el Milagro del Libro Abierto de 1868 hasta los 262 años en El Salto, las tres raíces de México en 1718, tu parentesco probado con don Miguel Hidalgo y Costilla (1630) y la Morelia de adobe de 1595.',
      people: [
        {
          id: 'abuelos-graciano-catalina',
          name: 'Tus abuelos maternos: Graciano Sánchez Ayala y Catalina Padilla Batalla',
          formalName: 'Graciano Sánchez Ayala (n. 1890) × Catalina Padilla Batalla (n. ~1909–1910)',
          relation: 'Tus abuelos maternos · Padres de tu mamá Artemia',
          dates: '1890 – 1947+ · Rancho El Salto, Chucándiro',
          branch: 'artemia',
          badge: 'De ella llevas el nombre · 1930 y 1947',
          summary: 'Tu abuelo Graciano fue el único evangelista entre 200 vecinos de El Salto en 1930 —escrito 19 renglones debajo de tu abuela Martina— y unió su vida a tu abuela Catalina, joven lectora de 20 años de quien llevas el nombre.',
          chain: ['Cata', 'Tu mamá: Artemia Sánchez Padilla', 'Tus abuelos: Graciano Sánchez y Catalina Padilla'],
          story: [
            'Tu abuelo Graciano Sánchez Ayala nació el 16 de diciembre de 1890 en Rancho El Salto. En el censo nacional del 15 de mayo de 1930 —apenas once meses después de la Guerra Cristera y a solo diecinueve renglones de tu abuela paterna Martina Arteaga— declaró con valentía ser "Ebanjelista" (anotado a lápiz "Protestante"), siendo el único entre doscientos vecinos de la ranchería, además de saber leer y escribir.',
            'A dos hojas censales vivía tu abuela Catalina Padilla Batalla, de 20 años, soltera, católica y también lectora, acompañando a su mamá viuda Rosario Batalla. De ella heredaste tu nombre, Cata. En septiembre de 1947, al fallecer en El Salto la hermana menor de Catalina (tu tía abuela Eleuteria Padilla), tu abuelo Graciano firmó como testigo presencial de la familia.'
          ],
          highlights: [
            'Graciano Sánchez Ayala: nacido el 16 de diciembre de 1890 en El Salto; único evangelista en 200 vecinos en mayo de 1930 y testigo en El Salto el 15 de septiembre de 1947.',
            'Catalina Padilla Batalla: nacida hacia 1909–1910 en El Salto; de 20 años y lectora en mayo de 1930; de ella llevas tu nombre.',
            'En la hoja censal de 1930, apenas 19 renglones separaban la casa de tu abuela paterna Martina Arteaga del hogar de tu abuelo materno Graciano.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1930_graciano_ebanjelista.jpg', label: 'Graciano en el Censo de El Salto (15 mayo 1930)' },
            { asset: 'assets/rec_artemia_1930_catalina_padilla.jpg', label: 'Catalina Padilla Batalla en El Salto (15 mayo 1930)' },
            { asset: 'assets/rec_artemia_1947_graciano_witness.jpg', label: 'Graciano como testigo en el sepelio de Eleuteria Padilla (1947)' }
          ]
        },
        {
          id: 'bisabuelos-sanchez-ayala-padilla-batalla',
          name: 'Tus bisabuelos: Santiago Sánchez y Rosa Ayala · Luis Padilla y Rosario Batalla',
          formalName: 'Santiago Sánchez Maciel (1866) × Rosa de la Luz Ayala (1868–1924) · Luis Padilla (~1857–1927) × Rosario Batalla (1871)',
          relation: 'Tus cuatro bisabuelos maternos · El Salto, Teremendo y Morelia',
          dates: '1857 – 1967 · Los padrinos de 1890 y 16 hijos',
          branch: 'artemia',
          badge: 'Padrinos en 1890 · 16 hijos',
          summary: 'Cuarenta años antes de que Graciano se casara con Catalina, los papás de ella (Luis Padilla y Rosario Batalla) fueron padrinos en la boda de los papás de él (Santiago Sánchez y Rosa Ayala).',
          chain: ['Cata', 'Tus abuelos: Graciano y Catalina', 'Tus bisabuelos: Sánchez–Ayala y Padilla–Batalla'],
          story: [
            'Por el lado de tu abuelo Graciano, su padre José Sacramento Santiago Sánchez Maciel nació en El Salto el 25 de noviembre de 1866 y se casó el 3 de febrero de 1890 con tu bisabuela Rosa de la Luz Ayala Ramírez (nacida en Rancho Tiristarán, Teremendo, el 4 de septiembre de 1868 y fallecida en El Salto en septiembre de 1924) —la verdadera madre biológica de Graciano y sus siete hermanos, distinta de Epifania Palomares, con quien Santiago casó en segundas nupcias en 1925.',
            'Por el lado de tu abuela Catalina, tus bisabuelos José Luis Padilla Cervantes y María Leocadia Rosario Batalla Sánchez (nacida en El Salto el 12 de diciembre de 1871) criaron dieciséis hijos entre El Salto y Morelia: el 29 de diciembre de 1903 Luis registró a seis de ellos en una sola mañana —incluidos los gemelos Rafael y Dionicia—, se casaron civilmente en Morelia en julio de 1924 tras 34 años juntos, y Luis falleció el 10 de julio de 1927 en Plazuela de San Juan #73 en plena suspensión del culto.',
            'Apenas cinco semanas después, el gemelo Rafael Padilla Batalla se casó en Morelia con Magdalena Ferreira, conectada por seis generaciones verificadas al Rancho de los Zapotes en Santa Ana Maya junto a los hijos de tu noveno abuelo Adriano de Ferreyra. Y en 1967, la hermana menor de Rosario —tu tía abuela Amada Batalla Sánchez— defendió con éxito en el Diario Oficial sus tierras de El Salto y La Coyotera.'
          ],
          highlights: [
            'El 3 de febrero de 1890, Luis Padilla y Rosario Batalla fueron padrinos de boda de Santiago Sánchez y Rosa Ayala.',
            'Rosa de la Luz Ayala Ramírez (1868–1924) es la madre biológica confirmada de tu abuelo Graciano.',
            'El 29 de diciembre de 1903, Luis Padilla registró a seis hijos en una sola mañana en Chucándiro, incluidos los gemelos Rafael y Dionicia.',
            'Rafael Padilla casó en agosto de 1927 con Magdalena Ferreira (6 generaciones verificadas hasta Rancho de los Zapotes, Santa Ana Maya).'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1868_rosa_ayala_bap.jpg', label: 'Bautismo de tu bisabuela Rosa de la Luz Ayala (1868)' },
            { asset: 'assets/rec_artemia_1871_rosario_batalla_bap.jpg', label: 'Bautismo de tu bisabuela Rosario Batalla (1871)' },
            { asset: 'assets/rec_artemia_1903_luis_padilla_six_kids.jpg', label: 'Luis Padilla registrando seis hijos en una mañana (1903)' },
            { asset: 'assets/rec_artemia_1924_padilla_morelia_wedding.jpg', label: 'Boda civil de Luis y Rosario en Morelia (1924)' },
            { asset: 'assets/rec_artemia_1927_luis_padilla_san_juan.jpg', label: 'Defunción de Luis Padilla en Plazuela de San Juan #73 (1927)' },
            { asset: 'assets/rec_artemia_1927_rafael_magdalena_ferreira.jpg', label: 'Boda de Rafael Padilla y Magdalena Ferreira (1927)' },
            { asset: 'assets/rec_artemia_1967_amada_batalla_dof.jpg', label: 'Tu tía abuela Amada Batalla en el Diario Oficial (1967)' }
          ]
        },
        {
          id: 'tatarabuelos-batalla-padilla-sanchez',
          name: 'Tus tatarabuelos: Esteban Batalla, Pablo Padilla y el Milagro del Libro Abierto (1868)',
          formalName: 'Esteban Batalla (1835–1894) × Juana Orozco/Sánchez · Pablo Padilla (1826–1865) × Toribia Cervantes · Antonio Sánchez (1832) × María Maciel',
          relation: 'Tus tatarabuelos maternos · Chucándiro, Rancho del Baño y Huandacareo',
          dates: '1826 – 1894 · Frente a frente en el mismo libro de 1868',
          branch: 'artemia',
          badge: 'El Milagro del Libro Abierto · 1868',
          summary: 'Al abrir el libro matrimonial de Chucándiro de 1868, tus tatarabuelos del lado de tu papá (Esteban Arteaga y Serapia Amezcua) están en la hoja izquierda y tu tatarabuelo del lado de tu mamá (Esteban Batalla) en la hoja derecha, casados por el mismo sacerdote.',
          chain: ['Cata', 'Tus bisabuelos maternos', 'Tus tatarabuelos: Batalla (1835), Padilla (1826) y Sánchez (1832)'],
          story: [
            'Tu tatarabuelo José Esteban Batalla Herrera nació el 26 de diciembre de 1835 (día de San Esteban) en los manantiales de Rancho del Baño, Chucándiro. Cuando se casó el 4 de julio de 1868 con María Modesta Juana de Jesús Orozco (conocida como Juana Sánchez), su partida quedó escrita frente a frente —26 días después— de la boda de tus tatarabuelos paternos Esteban Arteaga y Serapia Amezcua, ambas celebradas por el padre Eligio Llerena.',
            'Para aquella boda de 1868 se dibujó a mano un árbol de parentesco que demostró que María Antonia Arredondo y María Arredondo eran hermanas carnales, haciendo de sus padres Joseph Redondo y María Antonia de Estrada (1770/1785) dobles séptimos abuelos tuyos.',
            'En la misma generación caminan tus tatarabuelos José Pablo Marcelino Padilla Raya (bautizado el 8 de junio de 1826 en Huandacareo, anotado "Español" de Arroyo Blanco, casado en 1854 con María Toribia Cervantes) y José Antonio Sánchez Errejón (nacido en El Salto en 1832, cuya rama sube mediante el árbol a mano de 1884 hasta Petronila y Matías Sánchez en los años 1770).'
          ],
          highlights: [
            'El Milagro del Libro Abierto (8 jun. y 4 jul. 1868): Esteban Arteaga × Serapia Amezcua (izq.) y Esteban Batalla × María Juana Orozco (der.), casados por el mismo padre Eligio Llerena.',
            'Árbol a mano de junio de 1868: prueba que las hermanas María Antonia y María Arredondo unen dos veces a tu línea con Joseph Redondo y María Antonia de Estrada.',
            'José Esteban Batalla Herrera: nacido el 26 de diciembre de 1835 en Rancho del Baño, Chucándiro.',
            'José Pablo Marcelino Padilla Raya: bautizado el 8 de junio de 1826 en Huandacareo como "Español" de Arroyo Blanco; árbol a mano de 1884 remonta a los Sánchez a los años 1770.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1868_two_page_miracle.jpg', label: 'El Milagro del Libro Abierto en Chucándiro (1868)' },
            { asset: 'assets/rec_artemia_1868_batalla_arbol.jpg', label: 'Árbol dibujado a mano de las hermanas Arredondo (1868)' },
            { asset: 'assets/rec_artemia_1835_esteban_batalla_el_bano.jpg', label: 'Bautismo de Esteban Batalla en Rancho del Baño (1835)' },
            { asset: 'assets/rec_artemia_1826_pablo_padilla_espanol.jpg', label: 'Bautismo de Pablo Padilla, Español de Arroyo Blanco (1826)' },
            { asset: 'assets/rec_artemia_1884_sanchez_arbol.jpg', label: 'Árbol a mano de la familia Sánchez hasta ~1770 (1884)' }
          ]
        },
        {
          id: 'batalla-solorzano-1667',
          name: 'La travesía Batalla y Solórzano: de Marfil y Silao hasta El Salto (1667–1785)',
          formalName: 'Nicolás Batalla × Francisca de la Cruz · José de Solórzano × Teresa Hernández → Salvador Batalla × Margarita de Solórzano (1694)',
          relation: 'Tus 9.os y 10.os abuelos · Ocho generaciones seguidas del apellido Batalla',
          dates: '1667 – 1785 · Real de Marfil, Celaya, Apaseo, Silao, Salamanca y Morelia',
          branch: 'artemia',
          badge: '1667 · Real de Marfil y Silao',
          summary: 'Ocho generaciones consecutivas del apellido Batalla unen las haciendas mineras y agrícolas de Guanajuato (1667–1706) con la Catedral de Morelia, Teremendo, Rancho del Baño y El Salto.',
          chain: ['Cata', 'Tu tatarabuelo: Esteban Batalla (1835)', 'Tus 9.os y 10.os abuelos: Batalla y Solórzano (1667–1694)'],
          story: [
            'Siguiendo hacia atrás el apellido de tu bisabuela Rosario Batalla, las actas recorren ocho generaciones completas desde El Salto y Rancho del Baño hasta el Guanajuato del siglo XVII: Juan José Pablo Batalla → José Felipe Neri Batalla (Teremendo, 1789) → José Gregorio Batalla (Catedral de Morelia, 1760) → Carlos José Batalla (Salamanca, 1732) → Melchor de los Reyes Batalla (Salamanca, 1706; su esposa Marcelina Josefa de Guevara fue sepultada en la Catedral de Morelia en 1768).',
            'En febrero de 1694 en Silao, durante los años de escasez en el Bajío, queda registrada la unión de tus novenos abuelos Salvador de la Cruz Batalla y Margarita de Solórzano, nombrando a las dos parejas de tus décimos abuelos: Nicolás Batalla y Francisca de la Cruz (documentados en Apaseo en 1673) y José de Solórzano —español— junto a Teresa Hernández —mulata libre—, vecinos de Celaya registrados en el Real de Marfil el 7 de marzo de 1667.'
          ],
          highlights: [
            '7 de marzo de 1667 (Real de Marfil, Guanajuato): José de Solórzano (español) y Teresa Hernández (mulata libre), vecinos de la Ciudad de Celaya.',
            '28 de febrero de 1694 (Silao): Salvador de la Cruz Batalla (hijo de Nicolás Batalla y Francisca de la Cruz) y Margarita de Solórzano (hija de José de Solórzano y Teresa Hernández).',
            'Ocho generaciones continuas del apellido Batalla desde 1673 hasta tu bisabuela Rosario Batalla (1871).'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1667_marfil_solorzano.jpg', label: 'José de Solórzano y Teresa Hernández en Real de Marfil (1667)' },
            { asset: 'assets/rec_artemia_1694_silao_batalla_solorzano.jpg', label: 'Unión Batalla y Solórzano en Silao (28 feb. 1694)' }
          ]
        },
        {
          id: 'maciel-el-salto-1764',
          name: '262 años en la misma tierra: Nicolás Antonio Maciel en El Salto (1764)',
          formalName: 'Nicolás Antonio Maciel (n. ~1714) × María Rosa González',
          relation: 'Tus 5.os abuelos · Raíz más antigua verificada sobre el suelo de El Salto',
          dates: 'Casados el 15 de junio de 1762 · En El Salto el 10 de junio de 1764',
          branch: 'artemia',
          badge: 'El Salto desde 1764 · 262 años',
          summary: 'Más de un siglo antes de que naciera tu bisabuelo Santiago Sánchez, tus quintos abuelos Nicolás Antonio Maciel y María Rosa González ya vivían en el "Puesto de El Salto".',
          chain: ['Cata', 'Tu tatarabuela: María Maciel (m. 1887)', 'Tus 5.os abuelos: Nicolás Antonio Maciel (El Salto, 1764)'],
          story: [
            'Casados el 15 de junio de 1762 en Chucándiro, tus quintos abuelos Nicolás Antonio Maciel y María Rosa González aparecen el 10 de junio de 1764 viviendo ya en el "Puesto de El Salto" —la prueba más antigua de que tu sangre ha pisado esa misma tierra serrana por más de doscientos sesenta años continuos.',
            'De ellos nació tu cuarto abuelo don Francisco Maciel, quien el 16 de mayo de 1821 se casó con doña María Gertrudis Cardona (anotados ambos como "Españoles del Rancho del Salto"), padres de tu tatarabuela María Maciel.'
          ],
          highlights: [
            '10 de junio de 1764: registrados expresamente en el Puesto de El Salto, Chucándiro.',
            'Nicolás Antonio Maciel (nacido hacia 1714) figura como mestizo en 1762–1764 y mulato libre en 1767, reflejando la historia real del Michoacán virreinal.',
            'Enlaza directo con la boda de 1821 de don Francisco Maciel y doña María Gertrudis Cardona en El Salto.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1764_maciel_el_salto.jpg', label: 'Nicolás Antonio Maciel en el Puesto de El Salto (10 jun. 1764)' }
          ]
        },
        {
          id: 'cardona-liebana-villagomez-santoyo',
          name: 'Las tres raíces de México: Ortiz de Cardona, Liébana, Santoyo y Villagómez (1642–1726)',
          formalName: 'Juan Ortiz de Cardona × Josefa Mónica Márquez (1718) · Juan Hortiz de Cardona × Gerónima de Liébana (1677) · Bernardo de Bribiescas × Catarina Cortés (1726)',
          relation: 'Tus 7.os, 8.os y 9.os abuelos · Valladolid, Huaniqueo, Irapuato y Salvatierra',
          dates: '1642 – 1726 · Las dos ramas de tu abuelo Graciano se cruzan',
          branch: 'artemia',
          badge: '1642–1726 · Tres raíces unidas',
          summary: 'Un puente extraordinario en la historia de tu abuelo Graciano: en la Capilla de San José de Valladolid (1718) se unieron un español y una mujer morisca libre, y la dispensa de 1726 demuestra que las dos ramas de Graciano vuelven a encontrarse en Morelia.',
          chain: ['Cata', 'Tu abuelo: Graciano Sánchez Ayala', 'Tus 7.os–9.os abuelos: Cardona (1718/1677), Bribiescas (1726), Santoyo (1642)'],
          story: [
            'Por el lado paterno de tu abuelo Graciano, el 8 de enero de 1718 en la Capilla de San José de Valladolid se casaron tus séptimos abuelos don Juan Ortiz de Cardona (español) y Josefa Mónica Márquez (morisca libre), abrazando en un solo matrimonio las raíces española, indígena y afrodescendiente de México. Los padres de él —tus octavos abuelos don Juan Hortiz de Cardona y doña Gerónima de Liébana (española natural de Huaniqueo)— se habían casado en la Catedral de Morelia el 17 de enero de 1677.',
            'Por el lado materno de tu abuelo Graciano (Ayala–Ramírez), la dispensa de febrero de 1726 para don Bernardo de Bribiescas y doña Catarina Cortés prueba que los hermanos don Andrés y don Felipe Cortés (hijos de don Manuel Ruiz Cortés) entrelazaron dos veces la rama de tu bisabuela Rosa Ayala con la misma familia de 1595. Allí mismo florecen tus novenos abuelos Bernardo de Bribiesca (Pénjamo) y doña Feliciana de Mayorga y Santoyo (bautizada en Irapuato el 21 de junio de 1642), así como los Villagómez de Salvatierra —que convivieron de cerca como padrinos y testigos con los hijos de Dionicia de Castilleja del testamento de 1680, del lado de tu papá Pedro.'
          ],
          highlights: [
            '8 de enero de 1718 (Capilla de San José, Valladolid): don Juan Ortiz de Cardona (español) × Josefa Mónica Márquez (morisca libre).',
            '17 de enero de 1677 (Catedral de Morelia): don Juan Hortiz de Cardona × doña Gerónima de Liébana (natural de Huaniqueo).',
            'Febrero de 1726: dispensa de 3.º grado entre don Bernardo de Bribiescas y doña Catarina Cortés que enlaza tres rutas hacia 1595.',
            '21 de junio de 1642 (Irapuato): bautismo de doña Feliciana de Mayorga y Santoyo; 12 de mayo de 1680: testamento de Dionicia de Castilleja (Villagómez).'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1718_cardona_morisca_libre.jpg', label: 'Matrimonio Ortiz de Cardona y Josefa Mónica Márquez (1718)' },
            { asset: 'assets/rec_artemia_1677_cardona_liebana.jpg', label: 'Matrimonio Cardona–Liébana en la Catedral de Morelia (1677)' },
            { asset: 'assets/rec_artemia_1726_cortes_consanguinity.jpg', label: 'Dispensa de 1726 que confirma tres rutas a 1595' },
            { asset: 'assets/rec_artemia_1642_feliciana_santoyo.jpg', label: 'Bautismo de doña Feliciana de Mayorga y Santoyo (1642)' },
            { asset: 'assets/rec_artemia_1680_villagomez_will.jpg', label: 'Testamento de Dionicia de Castilleja · Villagómez (1680)' }
          ]
        },
        {
          id: 'hidalgo-parentesco-1630',
          name: 'Don Juan Ortiz Cortés y Doña Ana María de Sandoval (1630) · Parentesco con don Miguel Hidalgo y Costilla',
          formalName: 'Don Juan Ortiz Cortés "el Viejo" × Doña Ana María (Ana Mayor) de Sandoval',
          relation: 'Tus 10.os abuelos (once generaciones antes que tú) · Antepasados comunes con el Padre de la Patria',
          dates: 'Documentados el 11 de mayo de 1630 · Catedral de Morelia y Valle de Tarímbaro',
          branch: 'artemia',
          badge: 'Don Miguel Hidalgo · Tu primo cuarto en sexto grado',
          summary: 'Los libros de la Catedral de Morelia (1630) y las dispensas de 1679 y 1691 prueban paso a paso que compartes a estos abuelos directos con don Miguel Hidalgo y Costilla: el Padre de la Patria es tu primo cuarto en sexto grado.',
          chain: ['Cata', 'Don Juan Ortiz Cortés "el Mozo" (1655)', 'Tus 10.os abuelos: Don Juan Ortiz Cortés y Doña Ana María de Sandoval (1630) · Hidalgo'],
          story: [
            'El 11 de mayo de 1630, en el Sagrario de la Catedral de Morelia, tus décimos abuelos don Juan Ortiz Cortés "el Viejo" y doña Ana María (Ana Mayor) de Sandoval —vecinos del Valle de Tarímbaro— figuraron como padrinos de velación de su hermano Álvaro Cortés.',
            'Las dispensas de Morelia (1679) y Huaniqueo (1691) prueban que tuvieron por hijos legítimos a dos hermanos carnales: tu noveno abuelo don Juan Ortiz Cortés "el Mozo" (quien firmaba también Ortiz de Cardona, casado en Zamora en 1655 con Mariana Pérez de Garfias) y don Diego Felipe Cortés de Sandoval (establecido en la Hacienda de Sindurio, Huaniqueo).',
            'Desde don Diego Felipe Cortés de Sandoval, los documentos del Archivo Casa de Morelos trazan cinco pasos exactos hasta la Independencia de México: doña Elena Cortés Enríquez de Silva (1700) → doña Joaquina de Villaseñor y Cortés (1726) → doña Ana María Gallaga y Villaseñor (casada en 1750 con don Cristóbal Hidalgo y Costilla) → don Miguel Hidalgo y Costilla (nacido el 8 de mayo de 1753), tu primo cuarto en sexto grado.'
          ],
          highlights: [
            '11 de mayo de 1630 (Sagrario de la Catedral de Morelia): don Juan Ortiz Cortés "el Viejo" y doña Ana María de Sandoval, vecinos del Valle de Tarímbaro.',
            'Sus hijos fueron hermanos carnales: tu noveno abuelo don Juan Ortiz Cortés "el Mozo" y don Diego Felipe Cortés de Sandoval (antepasado de Hidalgo).',
            'Don Miguel Hidalgo y Costilla —quien además fue rector del mismo Colegio de San Nicolás (UMSNH) donde tú y Vicky estudiaron— es tu primo cuarto en sexto grado.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1630_hidalgo_mrca_morelia.jpg', label: 'Don Juan Ortiz Cortés y Doña Ana María de Sandoval (11 mayo 1630)' }
          ]
        },
        {
          id: 'diego-ruiz-cortes-1595-huerta-1600',
          name: 'La Valladolid de adobe (1595–1600): Diego Ruiz Cortés y Doña Leonor de Chávez · Pedro de la Huerta y Leonor Gutiérrez',
          formalName: 'Diego Ruiz Cortés × Doña Leonor de Chávez y Corona (1595–1606) · Pedro de la Huerta × Leonor Gutiérrez (1600)',
          relation: 'Tus 11.os abuelos (triple linaje) y tus 12.os abuelos · El horizonte más antiguo de tu mamá Artemia',
          dates: '1595 – 1606 · Sagrario de Valladolid (Morelia), Michoacán',
          branch: 'artemia',
          badge: '1595 y 1600 · Tres caminos directos',
          summary: 'En la Valladolid recién trazada de 1595 vivieron Diego Ruiz Cortés y doña Leonor de Chávez y Corona —tres veces tus antepasados directos—, junto a tus duodécimos abuelos Pedro de la Huerta y Leonor Gutiérrez (1600).',
          chain: ['Cata', 'Tres ramas de tu abuelo Graciano', 'Tus 11.os y 12.os abuelos en la Valladolid de 1595 y 1600'],
          story: [
            'En los libros más antiguos del Sagrario de Morelia (1595, Cofradía del Rosario de 1598, bautismo de tu décimo abuelo don Manuel Ruiz Cortés en enero de 1603 y bautismo de Álvaro el 31 de julio de 1606) brillan tus undécimos abuelos: Diego Ruiz Cortés y doña Leonor de Chávez y Corona.',
            'Al juntar las dispensas de 1657, 1726 y 1748 queda probado algo extraordinario: desciendes de esta sola pareja tres veces distintas a través de tu abuelo Graciano —una vez por su padre (vía don Juan Ortiz Cortés) y dos veces por su madre Rosa Ayala (vía los hermanos don Andrés y don Felipe Cortés).',
            'Y en la misma Valladolid de 1600, siguiendo la línea materna de doña Juana de la Huerta y Liébano (esposa de don Andrés Cortés), las actas de Morelia alcanzan una generación todavía más honda: tus duodécimos abuelos Pedro de la Huerta y Leonor Gutiérrez, padres de Pedro de la Huerta Agüero —completando catorce generaciones documentadas en la rama de tu mamá Artemia.'
          ],
          highlights: [
            'Diego Ruiz Cortés × Doña Leonor de Chávez y Corona (1595, 1598, 1603 y 31 de julio de 1606 en el Sagrario de Morelia): tres veces tus undécimos abuelos directos.',
            'Pedro de la Huerta × Leonor Gutiérrez (bautismo de 1600 en Morelia): tus duodécimos abuelos, la generación más profunda documentada del lado de tu mamá Artemia.',
            'Nota histórica honesta: las hipótesis sobre un origen en España en 1559 o parentescos secundarios con fray Diego de Chávez permanecen en estudio y no se afirman aquí como hechos probados.'
          ],
          docs: [
            { asset: 'assets/rec_artemia_1606_diego_ruiz_cortes_1595.jpg', label: 'Diego Ruiz Cortés y Doña Leonor Corona en Morelia (31 jul. 1606)' },
            { asset: 'assets/rec_artemia_1726_cortes_consanguinity.jpg', label: 'Dispensa de 1726 que confirma los tres caminos hasta 1595' }
          ]
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     SECCIÓN RECUERDOS Y LUGARES (FOTOS FAMILIARES + ZÓCALO 2009 + 12 LUGARES)
     ------------------------------------------------------------------------ */
  recuerdos: {
    fotos: [
      {
        asset: 'assets/portrait_Eduviges-Vicky-Ferreira_1960-2018_mom_obituary-profile.jpg',
        title: 'Tu hermana Vicky',
        date: '1960 – 2018',
        caption: 'La sonrisa cálida y luminosa de Eduviges "Vicky" Balderas Sánchez.'
      },
      {
        asset: 'assets/rec_1953_pedro_balderas_arteaga_portrait_card.jpg',
        title: 'Tu papá Pedro en 1953',
        date: '19 de mayo de 1953',
        caption: 'Retrato joven y firma original de José Pedro Balderas Arteaga a los 32 años en Nuevo Laredo.',
        isPedroCard: true
      },
      {
        asset: 'assets/photo_2009_zocalo_frank_6th_birthday.jpg',
        title: 'Periódico Zócalo · 6 años de Frank',
        date: '29 de mayo de 2009',
        caption: 'Nota de Ciudad Acuña nombrando con cariño a los papás de Frank y a "su tía Catalina Balderas".'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_wedding_dress.jpg',
        title: 'Vicky el día de su boda',
        date: '18 de septiembre de 1993',
        caption: 'Radiante de blanco el día en que unió su vida con Frank Sr.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_couple_in_white.jpg',
        title: 'Vicky y Frank vestidos de blanco',
        date: '18 de septiembre de 1993',
        caption: 'Con collares de flores celebrando su matrimonio en la frontera.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_1993-09-18_kitchen.jpg',
        title: 'Alegría familiar del 18 de septiembre',
        date: '18 de septiembre de 1993',
        caption: 'Un instante íntimo y alegre del día de la boda de Vicky y Frank.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_holding_baby.jpg',
        title: 'Vicky cargando a Frank bebé',
        date: '2003',
        caption: 'La ternura de Vicky estrenando su amor de mamá.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_young_child.jpg',
        title: 'Vicky y Frank de niño',
        date: 'Años 2000',
        caption: 'Miradas de complicidad y orgullo entre mamá e hijo.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_fountain_with_child.jpg',
        title: 'Tarde junto a la fuente',
        date: 'Años 2000',
        caption: 'Recuerdo de paseo familiar lleno de sol y sonrisas.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_man_and_child.jpg',
        title: 'Vicky, Frank Sr. y Frank Jr.',
        date: 'Años 2000',
        caption: 'El hogar unido que construyeron entre Del Rio y Ciudad Acuña.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_with_woman_and_child.jpg',
        title: 'Abrazos en familia',
        date: 'Años 2000',
        caption: 'Instante entrañable compartido en familia con Frank pequeño.'
      },
      {
        asset: 'assets/photo_Eduviges-Vicky-Ferreira_gallery_felicidad_group.jpg',
        title: 'Reunión de felicidad',
        date: 'Recuerdo familiar',
        caption: 'Rostros queridos celebrando juntos el don de estar en familia.'
      }
    ],

    lugares: [
      {
        asset: 'assets/place_umsnh_san_nicolas.jpg',
        title: 'Universidad Michoacana · San Nicolás',
        region: 'Morelia, Michoacán',
        caption: 'Casa de estudios fundada desde 1540 donde tú estudiaste Enfermería y tu hermana Vicky se tituló Ingeniera Química.'
      },
      {
        asset: 'assets/place_morelia_aqueduct.jpg',
        title: 'Acueducto de Morelia',
        region: 'Morelia, Michoacán',
        caption: 'Sus 253 arcos de cantera rosa abrazan la ciudad donde caminaron juntas en los años ochenta.'
      },
      {
        asset: 'assets/place_morelia_cathedral.jpg',
        title: 'Catedral de Morelia',
        region: 'Morelia, Michoacán',
        caption: 'Corazón de la antigua Valladolid de Michoacán, donde también pasaron los últimos días de tu tatarabuelo Víctor y de Ascención.'
      },
      {
        asset: 'assets/map_1839_hacienda_chucandiro_el_salto.jpg',
        title: 'Hacienda de Chucándiro y El Salto (Mapa 1839)',
        region: 'Chucándiro, Michoacán',
        caption: 'La tierra montañosa entre pinos y encinos donde nacieron tu abuelo Francisco, tu abuela Martina, tu papá Pedro y sus nueve hermanos.'
      },
      {
        asset: 'assets/place_alberca_teremendo.jpg',
        title: 'La Alberca de Teremendo',
        region: 'Teremendo, Michoacán',
        caption: 'Cráter volcánico de aguas esmeralda a pocos kilómetros de El Salto; allí fueron bautizados y casados tus ancestros Balderas desde 1803.'
      },
      {
        asset: 'assets/place_lake_cuitzeo_michoacan.jpg',
        title: 'El Lago de Cuitzeo',
        region: 'Michoacán y Guanajuato',
        caption: 'Espejo de agua que une Chucándiro, Huandacareo, Cuitzeo y Santa Ana Maya — el escenario del hallazgo Ferreira de 1701.'
      },
      {
        asset: 'assets/place_cuitzeo_augustinian_convent.jpg',
        title: 'Convento Agustino de Cuitzeo',
        region: 'Cuitzeo, Michoacán',
        caption: 'Testigo de piedra desde el siglo XVI de la región donde vivieron los Toledo, Villagómez y Ferreyra.'
      },
      {
        asset: 'assets/place_del_rio_acuna_bridge.jpg',
        title: 'Puente Internacional Del Rio – Ciudad Acuña',
        region: 'Coahuila y Texas · Río Bravo',
        caption: 'El puente sobre el Río Bravo que unió la historia de tu familia en Acuña con el encuentro de Vicky y Frank.'
      },
      {
        asset: 'assets/place_amistad_dam.jpg',
        title: 'Presa de la Amistad',
        region: 'Ciudad Acuña – Del Rio',
        caption: 'Las aguas azules de la frontera que abrazaron los años de tu familia en Ciudad Acuña.'
      },
      {
        asset: 'assets/place_del_rio_val_verde_courthouse.jpg',
        title: 'Corte del Condado de Val Verde',
        region: 'Del Rio, Texas',
        caption: 'Paisaje histórico de Del Rio, ciudad vecina y parte entrañable de la vida de Vicky y Frank.'
      },
      {
        asset: 'assets/place_valderas_leon_spain.jpg',
        title: 'Villa de Valderas',
        region: 'León, España',
        caption: 'Antigua villa amurallada que dio origen al apellido Valderas — suavizado con los siglos en Michoacán hasta volverse Balderas.'
      },
      {
        asset: 'assets/place_gautegiz_arteaga_basque.jpg',
        title: 'Gautegiz Arteaga',
        region: 'País Vasco, España',
        caption: 'Origen del apellido de tu abuela Martina Arteaga: en euskera, Arteaga significa "el lugar de las encinas".'
      }
    ]
  }
};

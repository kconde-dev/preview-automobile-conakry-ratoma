import type { CategoryMeta, ClientConfig } from '../types/client';
import { CATEGORY_NAVIGATION } from '../utils/themeEngine';

export const CATEGORY_LIST: CategoryMeta[] = [
  { id: 'transit', label: 'Transit, Douane & Logistique', shortLabel: 'Transit & Douane' },
  { id: 'btp', label: 'BTP, Génie Civil & Architecture', shortLabel: 'BTP & Génie Civil' },
  { id: 'mines', label: 'Mines, Énergie & Sous-Traitance Industrielle', shortLabel: 'Mines & Énergie' },
  { id: 'import-export', label: 'Import-Export & Négoce Général', shortLabel: 'Import-Export' },
  { id: 'conseil', label: 'Cabinets Juridiques, Comptables & Conseil', shortLabel: 'Juridique & Conseil' },
  { id: 'clinique', label: 'Cliniques, Cabinets Médicaux & Laboratoires', shortLabel: 'Clinique & Labo' },
  { id: 'pharmacie', label: 'Pharmacies & Parapharmacies', shortLabel: 'Pharmacie' },
  { id: 'hotel', label: 'Hôtels, Résidences Meublées & Appart-Hôtels', shortLabel: 'Hôtel & Résidence' },
  { id: 'voyage', label: 'Agences de Voyage, Billetterie & Tourisme', shortLabel: 'Voyage & Tourisme' },
  { id: 'restaurant', label: 'Restaurants, Traiteurs & Pâtisseries', shortLabel: 'Restaurant & Traiteur' },
  { id: 'ecole', label: 'Écoles Privées, Universités & Centres de Formation', shortLabel: 'Écoles & Formation' },
  { id: 'immobilier', label: 'Immobilier, Agences & Gestion Locative', shortLabel: 'Immobilier' },
  { id: 'auto', label: 'Automobile, Pièces Détachées & Location de Véhicules', shortLabel: 'Auto & Location' },
  { id: 'quincaillerie', label: 'Quincaillerie, Matériaux & Équipements', shortLabel: 'Quincaillerie' },
  { id: 'boutique', label: 'Boutiques, Mode, Beauté & Commerce Spécialisé', shortLabel: 'Mode & Boutique' },
];

export const SAMPLE_PRESETS: Record<string, ClientConfig> = {
  transit: {
    isLiveClient: false,
    categoryId: 'transit',
    themeStyle: 'bold-industrial',
    heroVariant: 'split-card',
    headerVariant: 'top-utility-strip',
    sectionOrder: 'services-first',
    cardVariant: 'accent-framed',
    accentStyle: 'balanced-metallic',
    palette: {
      primary: '#0F3D5E',
      secondary: '#1B4965',
      accent: '#D97706',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'bold-industrial',
      heroVariant: 'split-card',
      headerVariant: 'top-utility-strip',
      sectionOrder: 'services-first',
      cardVariant: 'accent-framed',
      accentStyle: 'balanced-metallic',
      palette: {
        primary: '#0F3D5E',
        secondary: '#1B4965',
        accent: '#D97706',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Atlantique Transit Guinée',
      shortName: 'Atlantique Transit',
      tagline: 'Dédouanement rapide au Port Autonome de Conakry et fret sécurisé',
      description:
        'Nous prenons en charge vos conteneurs, véhicules et marchandises à l’arrivée au Port de Conakry ou à l’Aéroport Ahmed Sékou Touré, avec suivi clair sur WhatsApp du manifeste jusqu’à votre entrepôt.',
      badgeText: 'Agrément Douane Guinée',
      establishedYear: '2016',
    },
    contact: {
      whatsapp: '+224622418900',
      phoneDisplay: '+224 622 41 89 00',
      email: 'operations@atlantiquetransit-gn.com',
      neighborhood: 'Almamya, Kaloum',
      city: 'Conakry',
      address: 'Avenue de la République, près du Port Autonome, Almamya, Kaloum',
      hours: 'Lun – Sam · 08h00 – 18h00',
      googleMapsUrl: 'https://maps.google.com/?q=Almamya+Kaloum+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      secondaryUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Manutention et sortie rapide des conteneurs 20p & 40p au Port Autonome de Conakry',
          tag: 'Terminal Maritime',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Parc logistique et escorte de véhicules utilitaires vers les corridors miniers',
          tag: 'Corridor Boké',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Suivi documentaire Sydonia et préparation des déclarations en bureau à Almamya',
          tag: 'Bureau Kaloum',
        },
      ],
    },
    stats: [
      { value: '48h–72h', label: 'Sortie moyenne Port de Conakry' },
      { value: '10+ ans', label: 'Agrément douane & logistique' },
    ],
    highlights: [
      'Port Autonome de Conakry à 5 min',
      'Sortie conteneur sous 48h à 72h',
      'Suivi direct du dossier sur WhatsApp',
      'Livraison vers Kindia, Boké et Kankan',
    ],
    services: [
      {
        title: 'Dédouanement Maritime & Conteneurs',
        description:
          'Déclaration en douane (20 pieds, 40 pieds et groupage), liquidation des droits et enlèvement rapide au terminal.',
        tag: 'Import Maritime',
        priceOrNote: 'Devis sous 2h avec BL',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
      {
        title: 'Transit Aérien Express (Gbessia)',
        description:
          'Récupération et mainlevée des colis urgents, équipements médicaux ou pièces détachées à l’aéroport.',
        tag: 'Fret Aérien',
        priceOrNote: 'Sortie le jour même',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Dédouanement Véhicules & Engins',
        description:
          'Prise en charge complète de vos voitures particulières, camions et engins BTP dès la descente du navire.',
        tag: 'Parc Auto',
        priceOrNote: 'Tarif forfaitaire transparent',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Transport Routier & Escorte Intérieur',
        description:
          'Acheminement par plateau ou fourgon vers les zones minières de Boké, Sangarédi, Fria et Kamsar.',
        tag: 'Corridor National',
        priceOrNote: 'Assurance marchandise incluse',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Mamadou Saliou Diallo',
        roleOrContext: 'Importateur matériaux',
        neighborhood: 'Madina, Matam',
        rating: 5,
        quote:
          'Mon conteneur 40 pieds est sorti du Port de Conakry en 52 heures sans aucun imprévu. On recevait chaque quittance en photo sur WhatsApp.',
      },
      {
        name: 'Aïssatou Barry',
        roleOrContext: 'Responsable achats ONG',
        neighborhood: 'Kaloum',
        rating: 5,
        quote:
          'Équipe réactive pour nos colis médicaux arrivés à Gbessia. Mainlevée bouclée dans la journée et livraison directe à notre dépôt.',
      },
      {
        name: 'Ibrahima Kalil Konaté',
        roleOrContext: 'Transporteur minier',
        neighborhood: 'Kipé, Ratoma',
        rating: 5,
        quote:
          'Très sérieux sur les formalités de véhicules et le convoyage jusqu’à Kamsar. Devis clair respecté du début à la fin.',
      },
    ],
    faqs: [
      {
        question: 'Quels documents faut-il envoyer pour obtenir un devis ?',
        answer:
          'Il suffit de nous transmettre le connaissement (BL ou LTA), la facture fournisseur et la liste de colisage par WhatsApp. Nous vous répondons sous 2 heures.',
      },
      {
        question: 'Quel est le délai moyen pour sortir un conteneur au Port de Conakry ?',
        answer:
          'Lorsque les documents sont complets avant l’arrivée du navire, la sortie se fait généralement entre 48h et 72h ouvrées.',
      },
      {
        question: 'Livrez-vous les marchandises hors de Conakry ?',
        answer:
          'Oui, nous organisons le transport par camion plateau ou fourgon sécurisé vers Kindia, Boké, Kamsar, Labé, Kankan et Nzérékoré.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Estimez votre dossier de transit',
      sectionSubtitle:
        'Sélectionnez le type d’expédition et la priorité pour envoyer votre demande pré-remplie à notre déclarant en douane.',
      ctaLabel: 'Recevoir une cotation sur WhatsApp',
      quickOptionsLabel: 'Nature du chargement',
      quickOptions: ['Conteneur 20 pieds', 'Conteneur 40 pieds', 'Véhicule / Engin', 'Colis aérien'],
      secondaryOptionsLabel: 'Urgence de traitement',
      secondaryOptions: ['Standard (48-72h)', 'Express prioritaire', 'Enlèvement + Transport'],
      items: [
        {
          id: 'tr-1',
          title: 'Terminal Conteneurs Port de Conakry',
          category: 'Voie Maritime',
          meta: 'Quai Nord · Kaloum',
          detail: 'Suivi Sydonia, visite douanière accompagnée et bon à enlever sans frais cachés.',
          priceOrDelay: 'Délai moyen 48h',
        },
        {
          id: 'tr-2',
          title: 'Corridor Conakry — Boké / Kamsar',
          category: 'Logistique Minière',
          meta: 'Camions plateau 40T',
          detail: 'Convoyage sécurisé de pièces industrielles, groupes électrogènes et matériaux.',
          priceOrDelay: 'Départ quotidien',
        },
        {
          id: 'tr-3',
          title: 'Fret Aéroportuaire Ahmed Sékou Touré',
          category: 'Voie Aérienne',
          meta: 'Zone Fret Gbessia',
          detail: 'Traitement prioritaire des LTA pour commandes urgentes et échantillons.',
          priceOrDelay: 'Mainlevée en 6h',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.transit,
    showVitflowPreviewBar: true,
  },

  btp: {
    isLiveClient: false,
    categoryId: 'btp',
    themeStyle: 'executive-editorial',
    heroVariant: 'showcase-grid',
    headerVariant: 'clean-bar',
    sectionOrder: 'proof-first',
    cardVariant: 'editorial-bordered',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#1E3A5F',
      secondary: '#2B4C5B',
      accent: '#C25E00',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'executive-editorial',
      heroVariant: 'showcase-grid',
      headerVariant: 'clean-bar',
      sectionOrder: 'proof-first',
      cardVariant: 'editorial-bordered',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#1E3A5F',
        secondary: '#2B4C5B',
        accent: '#C25E00',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Nimba Bâtiment & Ouvrages',
      shortName: 'Nimba BTP',
      tagline: 'Construction de villas, immeubles R+4 et aménagement urbain à Conakry',
      description:
        'De l’étude de sol et des plans d’architecture jusqu’aux finitions clés en main, nos ingénieurs accompagnent particuliers, promoteurs et entreprises à Ratoma, Lambanyi et Kaloum.',
      badgeText: 'Ingénierie & Construction',
      establishedYear: '2014',
    },
    contact: {
      whatsapp: '+224628541210',
      phoneDisplay: '+224 628 54 12 10',
      email: 'etudes@nimbabtp-conakry.com',
      neighborhood: 'Kipé, Ratoma',
      city: 'Conakry',
      address: 'Route de la Corniche Nord, Immeuble Kaba, Kipé, Ratoma',
      hours: 'Lun – Sam · 08h30 – 17h30',
      googleMapsUrl: 'https://maps.google.com/?q=Kipe+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      secondaryUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Villas contemporaines et immeubles de rapport livrés clés en main à Kipé',
          tag: 'Réalisation Villa',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Aménagement de bureaux vitrés et sièges sociaux pour entreprises à Kaloum',
          tag: 'Espaces Pro',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Logistique chantier, VRD et suivi technique hebdomadaire pour la diaspora',
          tag: 'Génie Civil',
        },
      ],
    },
    stats: [
      { value: '28+ projets', label: 'Villas & R+3 livrés à Conakry' },
      { value: '100% suivi', label: 'Rapports vidéo chaque vendredi' },
    ],
    highlights: [
      'Plus de 28 chantiers livrés à Conakry',
      'Devis quantitatif détaillé poste par poste',
      'Suivi photo hebdomadaire pour la diaspora',
      'Respect strict des normes béton & ferraillage',
    ],
    services: [
      {
        title: 'Plans Architecturaux & Permis de Construire',
        description:
          'Conception 2D/3D réaliste adaptée au climat côtier de Conakry et montage du dossier administratif.',
        tag: 'Bureau d’Études',
        priceOrNote: 'Livraison plans sous 10 jours',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Construction Clés en Main (Villas & Immeubles)',
        description:
          'Gros œuvre, dalle pleine, plomberie, électricité et revêtements avec garantie décennale sur la structure.',
        tag: 'Chantier Complet',
        priceOrNote: 'Paiement par avancement vérifié',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Rénovation de Bureaux & Commerces',
        description:
          'Aménagement de showrooms, cloisons vitrées, faux plafonds et façades modernes à Kaloum et Kipé.',
        tag: 'Espaces Pro',
        priceOrNote: 'Visite technique gratuite',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Forage, Assainissement & Voirie VRD',
        description:
          'Pavage de cours, murs de soutènement, fosses septiques modernes et raccordements.',
        tag: 'Génie Civil',
        priceOrNote: 'Équipe dédiée sur site',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Oumar Bailo Sow',
        roleOrContext: 'Propriétaire villa (Diaspora)',
        neighborhood: 'Lambanyi, Ratoma',
        rating: 5,
        quote:
          'Depuis Paris, j’ai suivi chaque étape de mon duplex grâce aux vidéos chaque vendredi. Le budget fer et ciment a été respecté.',
      },
      {
        name: 'Mariama Ciré Camara',
        roleOrContext: 'Directrice agence',
        neighborhood: 'Almamya, Kaloum',
        rating: 5,
        quote:
          'Nos nouveaux bureaux à Kaloum ont été rénovés en 6 semaines avec des finitions impeccables et une climatisation bien pensée.',
      },
      {
        name: 'Thierno Amadou Diallo',
        roleOrContext: 'Promoteur immobilier',
        neighborhood: 'Kipé, Ratoma',
        rating: 5,
        quote:
          'Un vrai bureau d’études sérieux sur le dosage du béton et les délais. Nous travaillons ensemble sur notre deuxième R+3.',
      },
    ],
    faqs: [
      {
        question: 'Faites-vous les visites de terrain avant d’établir le devis ?',
        answer:
          'Oui, un ingénieur se déplace gratuitement sur votre terrain à Conakry (Kaloum, Dixinn, Ratoma, Matam, Matoto) et jusqu’à Coyah pour relever les mesures.',
      },
      {
        question: 'Comment la diaspora peut-elle suivre l’avancement des travaux ?',
        answer:
          'Chaque vendredi, vous recevez un rapport WhatsApp avec photos, courtes vidéos du chantier, état des matériaux et planning de la semaine suivante.',
      },
      {
        question: 'Comment sont échelonnés les paiements ?',
        answer:
          'Les paiements se font par paliers d’avancement vérifiés (fondations, élévation, dalle, second œuvre, remise des clés) par virement bancaire ou chèque certifié.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Préparez votre visite chantier ou devis BTP',
      sectionSubtitle:
        'Choisissez la nature de votre projet et votre quartier pour planifier une visite technique avec notre chef de projet.',
      ctaLabel: 'Planifier une étude sur WhatsApp',
      quickOptionsLabel: 'Type de projet',
      quickOptions: ['Villa R+1 / Duplex', 'Immeuble locatif R+3+', 'Rénovation bureaux', 'Étude & Plans 3D'],
      secondaryOptionsLabel: 'Zone du terrain',
      secondaryOptions: ['Kipé / Ratoma / Lambanyi', 'Kaloum / Dixinn', 'Coyah / Dubréka'],
      items: [
        {
          id: 'btp-1',
          title: 'Résidence Les Manguiers — Lambanyi',
          category: 'Réalisation Livré 2025',
          meta: 'Immeuble R+3 · 6 appartements',
          detail: 'Structure béton armé, façade ventilée anti-humidité et parking pavé.',
          priceOrDelay: 'Livré en 11 mois',
        },
        {
          id: 'btp-2',
          title: 'Siège Commercial — Almamya Kaloum',
          category: 'Rénovation Complète',
          meta: '420 m² · Open space & vitrine',
          detail: 'Réfection complète des réseaux électriques, climatisation centrale et menuiserie alu.',
          priceOrDelay: 'Livré en 7 semaines',
        },
        {
          id: 'btp-3',
          title: 'Suivi Diaspora Transparent',
          category: 'Service Dédié',
          meta: 'Rapports vidéo & factures',
          detail: 'Idéal pour les Guinéens de l’étranger : compte-rendu chaque vendredi sur WhatsApp.',
          priceOrDelay: 'Inclus sans surcoût',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.btp,
    showVitflowPreviewBar: true,
  },

  mines: {
    isLiveClient: false,
    categoryId: 'mines',
    themeStyle: 'bold-industrial',
    heroVariant: 'full-banner',
    headerVariant: 'clean-bar',
    sectionOrder: 'services-first',
    cardVariant: 'accent-framed',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#1E293B',
      secondary: '#334155',
      accent: '#EAB308',
      surfaceMode: 'dark',
    },
    design: {
      themeStyle: 'bold-industrial',
      heroVariant: 'full-banner',
      headerVariant: 'clean-bar',
      sectionOrder: 'services-first',
      cardVariant: 'accent-framed',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#1E293B',
        secondary: '#334155',
        accent: '#EAB308',
        surfaceMode: 'dark',
      },
    },
    language: 'fr',
    brand: {
      name: 'Bauxite Énergie & Maintenance',
      shortName: 'BEM Guinée',
      tagline: 'Maintenance industrielle, énergie solaire et sous-traitance minière',
      description:
        'Partenaire technique des sites miniers et plateformes logistiques entre Conakry, Boké et Siguiri. Nous fournissons des techniciens qualifiés, groupes électrogènes et équipements EPI certifiés.',
      badgeText: 'Sous-Traitant Industriel',
      establishedYear: '2018',
    },
    contact: {
      whatsapp: '+224624903315',
      phoneDisplay: '+224 624 90 33 15',
      email: 'support@bem-guinee.com',
      neighborhood: 'Matam, Corniche Sud',
      city: 'Conakry',
      address: 'Zone Industrielle de Matam, face à la route du Niger, Conakry',
      hours: 'Lun – Sam · 07h30 – 18h30 · Astreinte 24/7',
      googleMapsUrl: 'https://maps.google.com/?q=Matam+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      secondaryUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Base technique Matam équipée en solaire hybride et flotte d’intervention terrain',
          tag: 'Atelier & Solaire',
        },
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Approvisionnement industriel et logistique lourde vers Boké et Kamsar',
          tag: 'Corridor Minier',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Coordination HSE et préparation des dossiers techniques à Conakry',
          tag: 'Ingénierie HSE',
        },
      ],
    },
    stats: [
      { value: '24/7 HSE', label: 'Astreinte Conakry & Boké' },
      { value: '800 kVA', label: 'Maintenance groupes & solaire' },
    ],
    highlights: [
      'Conformité HSE & normes minières',
      'Intervention rapide Conakry & Corridor Boké',
      'Stock permanent de pièces & filtres',
      'Techniciens certifiés haute tension & diesel',
    ],
    services: [
      {
        title: 'Groupes Électrogènes & Maintenance Diesel',
        description:
          'Vente, location et entretien préventif de groupes de 30 kVA à 800 kVA pour chantiers et bases-vie.',
        tag: 'Énergie Critique',
        priceOrNote: 'Contrat astreinte 24h/24',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Centrales Solaires Hybrides pour Sites Isolés',
        description:
          'Dimensionnement et installation solaire avec batteries lithium pour réduire la consommation de gasoil.',
        tag: 'Solaire Pro',
        priceOrNote: 'Audit énergétique sur site',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Fourniture d’Équipements EPI & Sécurité',
        description:
          'Chaussures de sécurité S3, casques, harnais, gilets haute visibilité et extincteurs homologués.',
        tag: 'Sécurité HSE',
        priceOrNote: 'Livraison en gros sous 48h',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
      {
        title: 'Soudure Industrielle & Chaudronnerie',
        description:
          'Réparation de godets, bennes, cuves à carburant et structures métalliques en atelier ou sur site.',
        tag: 'Atelier Matam',
        priceOrNote: 'Équipe mobile équipée',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Sékouba Kourouma',
        roleOrContext: 'Chef de base logistique',
        neighborhood: 'Matam, Conakry',
        rating: 5,
        quote:
          'Depuis que BEM gère nos groupes 250 kVA, aucune coupure n’a ralenti notre entrepôt. Leur équipe d’astreinte répond même la nuit.',
      },
      {
        name: 'Jean-Paul Kolié',
        roleOrContext: 'Coordinateur HSE',
        neighborhood: 'Kamsar / Kaloum',
        rating: 5,
        quote:
          'Lots de chaussures S3 et harnais livrés conformes en 48h avec fiches techniques. Fournisseur fiable pour nos audits.',
      },
      {
        name: 'Abdoulaye Condé',
        roleOrContext: 'Responsable parc engins',
        neighborhood: 'Matoto',
        rating: 5,
        quote:
          'Travail de chaudronnerie propre sur nos bennes et installation solaire très rentable sur notre base terrain.',
      },
    ],
    faqs: [
      {
        question: 'Intervenez-vous en dehors de Conakry sur les sites miniers ?',
        answer:
          'Oui, nos équipes mobiles interviennent régulièrement à Boké, Kamsar, Sangarédi, Kindia, Fria et Siguiri avec véhicule atelier équipé.',
      },
      {
        question: 'Les pièces de rechange et filtres pour groupes sont-ils en stock ?',
        answer:
          'Nous maintenons à Matam un stock permanent de filtres, injecteurs, AVR et batteries industrielles pour les principales marques (Perkins, Caterpillar, Cummins).',
      },
      {
        question: 'Fournissez-vous des factures proforma et attestations fiscales pour les appels d’offres ?',
        answer:
          'Oui, tous nos dossiers incluent RCCM, NIF, quitus fiscal à jour et fiches de conformité HSE.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Demande technique ou approvisionnement site',
      sectionSubtitle:
        'Indiquez le besoin industriel et la région d’intervention pour recevoir une offre technique et financière rapide.',
      ctaLabel: 'Envoyer la fiche besoin sur WhatsApp',
      quickOptionsLabel: 'Domaine technique',
      quickOptions: ['Groupe électrogène', 'Kit Solaire Hybride', 'Lot EPI & Sécurité', 'Maintenance mécanique'],
      secondaryOptionsLabel: 'Zone d’intervention',
      secondaryOptions: ['Conakry & Périphérie', 'Boké / Kamsar / Sangarédi', 'Siguiri / Kindia / Beyla'],
      items: [
        {
          id: 'min-1',
          title: 'Pack Maintenance Groupe 100–500 kVA',
          category: 'Service Terrain',
          meta: 'Révision toutes les 250h',
          detail: 'Vidange, filtration d’origine, test charge et rapport complet remis au chef de base.',
          priceOrDelay: 'Astreinte 24/7',
        },
        {
          id: 'min-2',
          title: 'Dotation EPI Complète Équipe 25 Agents',
          category: 'Stock Matam',
          meta: 'Norme EN ISO 20345',
          detail: 'Casques, lunettes, gants anti-coupure, gilets et chaussures disponibles immédiatement.',
          priceOrDelay: 'Prêt au retrait',
        },
        {
          id: 'min-3',
          title: 'Système Hybride Base-Vie 30 kWc',
          category: 'Énergie Solaire',
          meta: 'Onduleurs industriels',
          detail: 'Autonomie silencieuse de nuit et baisse de 60% de la facture carburant.',
          priceOrDelay: 'Installation en 10j',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.mines,
    showVitflowPreviewBar: true,
  },

  'import-export': {
    isLiveClient: false,
    categoryId: 'import-export',
    themeStyle: 'executive-editorial',
    heroVariant: 'split-card',
    headerVariant: 'clean-bar',
    sectionOrder: 'offers-first',
    cardVariant: 'soft-tinted',
    accentStyle: 'balanced-metallic',
    palette: {
      primary: '#14532D',
      secondary: '#1F514C',
      accent: '#B45309',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'executive-editorial',
      heroVariant: 'split-card',
      headerVariant: 'clean-bar',
      sectionOrder: 'offers-first',
      cardVariant: 'soft-tinted',
      accentStyle: 'balanced-metallic',
      palette: {
        primary: '#14532D',
        secondary: '#1F514C',
        accent: '#B45309',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Fouta Négoce & Distribution',
      shortName: 'Fouta Négoce',
      tagline: 'Importation directe de denrées de base et négoce de produits guinéens',
      description:
        'Basés à Madina et Kaloum, nous approvisionnons les grossistes, supermarchés et institutions en riz, huile, sucre et farine, tout en exportant anacarde, mangue séchée et beurre de karité.',
      badgeText: 'Import & Export Guinée',
      establishedYear: '2015',
    },
    contact: {
      whatsapp: '+224621774500',
      phoneDisplay: '+224 621 77 45 00',
      email: 'ventes@foutanegoce.com',
      neighborhood: 'Madina, Matam',
      city: 'Conakry',
      address: 'Carrefour Madina Marché, Immeuble Diallo, Conakry',
      hours: 'Lun – Sam · 08h00 – 18h00',
      googleMapsUrl: 'https://maps.google.com/?q=Madina+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      secondaryUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Conteneurs import/export acheminés entre le Port de Conakry et nos dépôts',
          tag: 'Import Maritime',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Flotte de livraison rapide vers Madina, Kagbelen et les régions intérieures',
          tag: 'Distribution Gros',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Bureau commercial pour contrats de campagne et factures proforma',
          tag: 'Négoce B2B',
        },
      ],
    },
    stats: [
      { value: '50+ sacs', label: 'Vente gros dès la palette' },
      { value: '2 dépôts', label: 'Stocks Madina & Kagbelen' },
    ],
    highlights: [
      'Entrepôts sécurisés à Madina et Kagbelen',
      'Vente en gros à partir de 50 sacs ou cartons',
      'Traçabilité complète à l’export agricole',
      'Tarifs dégressifs pour revendeurs régionaux',
    ],
    services: [
      {
        title: 'Approvisionnement Grossiste Alimentaire',
        description:
          'Riz parfumé et étuvé, huile végétale raffinée, sucre et farine disponibles sur stock à Conakry.',
        tag: 'Distribution Gros',
        priceOrNote: 'Livraison dès 1 tonne',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
      {
        title: 'Export de Noix de Cajou & Produits Locaux',
        description:
          'Collecte en Basse-Guinée et Moyenne-Guinée, calibrage en sacs jute et préparation à l’embarquement.',
        tag: 'Export Agricole',
        priceOrNote: 'Contrats de campagne',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Sourcing International sur Commande',
        description:
          'Recherche de fournisseurs fiables en Turquie, Dubaï, Chine et Europe avec contrôle avant expédition.',
        tag: 'Centrale d’Achat',
        priceOrNote: 'Commission transparente',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Elhadj Alpha Oumar Barry',
        roleOrContext: 'Commerçant grossiste',
        neighborhood: 'Madina, Matam',
        rating: 5,
        quote:
          'Je m’approvisionne en riz et huile chez Fouta Négoce depuis 4 ans. Qualité régulière et enlèvement rapide au magasin de Kagbelen.',
      },
      {
        name: 'Kadiatou Soumah',
        roleOrContext: 'Gérante supérette',
        neighborhood: 'Lambanyi, Ratoma',
        rating: 5,
        quote:
          'Tarifs gros intéressants dès la palette et livraison ponctuelle en boutique sans rupture de stock.',
      },
      {
        name: 'Moussa Bangoura',
        roleOrContext: 'Exportateur agricole',
        neighborhood: 'Kaloum',
        rating: 5,
        quote:
          'Très bonne maîtrise du calibrage d’anacarde et des documents phytosanitaires pour l’embarquement au port.',
      },
    ],
    faqs: [
      {
        question: 'Quelle est la quantité minimale pour acheter au tarif grossiste ?',
        answer:
          'Les tarifs gros s’appliquent à partir de 50 sacs ou cartons panachés. Pour les commandes dès 1 tonne, la livraison est offerte dans Conakry.',
      },
      {
        question: 'Pouvons-nous visiter l’entrepôt avant de régler ?',
        answer:
          'Bien sûr. Nos magasins de Madina et Kagbelen sont ouverts du lundi au samedi pour vérifier la qualité et la date des lots.',
      },
      {
        question: 'Quels modes de paiement acceptez-vous ?',
        answer:
          'Règlement au comptant, virement bancaire local (Ecobank, Vista, Société Générale) ou chèque certifié.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Tarif du jour & demande de proforma',
      sectionSubtitle:
        'Sélectionnez le produit et le volume souhaité pour recevoir notre facture proforma actualisée sur WhatsApp.',
      ctaLabel: 'Demander la proforma du jour',
      quickOptionsLabel: 'Gamme souhaitée',
      quickOptions: ['Riz (25kg / 50kg)', 'Huile & Sucre', 'Noix de Cajou Export', 'Sourcing sur mesure'],
      secondaryOptionsLabel: 'Volume estimé',
      secondaryOptions: ['1 à 5 tonnes', '10 à 20 tonnes', 'Conteneur complet'],
      items: [
        {
          id: 'ie-1',
          title: 'Riz Parfumé Long Grain — Sacs 25 kg',
          category: 'Stock Disponible',
          meta: 'Entrepôt Kagbelen',
          detail: 'Qualité 5% brisure, idéal pour grossistes et cantines d’entreprise.',
          priceOrDelay: 'Stock permanent',
        },
        {
          id: 'ie-2',
          title: 'Anacarde Brute Guinée — Récolte Saison',
          category: 'Exportation',
          meta: 'KOR 47–49 lbs',
          detail: 'Humidité contrôlée < 9%, mise en conteneur au Port de Conakry.',
          priceOrDelay: 'Contrat FOB Conakry',
        },
        {
          id: 'ie-3',
          title: 'Huile Végétale Bidon 20L',
          category: 'Stock Disponible',
          meta: 'Entrepôt Madina',
          detail: 'Enlèvement rapide par palette ou livraison dans tout Grand Conakry.',
          priceOrDelay: 'Tarif gros sur WhatsApp',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION['import-export'],
    showVitflowPreviewBar: true,
  },

  conseil: {
    isLiveClient: false,
    categoryId: 'conseil',
    themeStyle: 'executive-editorial',
    heroVariant: 'minimal-directory',
    headerVariant: 'centered-crest',
    sectionOrder: 'services-first',
    cardVariant: 'editorial-bordered',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#1E2433',
      secondary: '#2D3250',
      accent: '#9A6B2F',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'executive-editorial',
      heroVariant: 'minimal-directory',
      headerVariant: 'centered-crest',
      sectionOrder: 'services-first',
      cardVariant: 'editorial-bordered',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#1E2433',
        secondary: '#2D3250',
        accent: '#9A6B2F',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Cabinet Kaloum Conseil & Droit',
      shortName: 'Kaloum Conseil',
      tagline: 'Création d’entreprise OHADA, fiscalité guinéenne et conseil juridique',
      description:
        'Nous accompagnons dirigeants, investisseurs et PME à Conakry dans la création de sociétés à l’APIP, le suivi comptable mensuel, le droit du travail et la sécurisation de leurs contrats.',
      badgeText: 'Expertise OHADA & Fiscalité',
      establishedYear: '2013',
    },
    contact: {
      whatsapp: '+224620338812',
      phoneDisplay: '+224 620 33 88 12',
      email: 'contact@kaloumconseil.gn',
      neighborhood: 'Sandervalia, Kaloum',
      city: 'Conakry',
      address: '6e Avenue, Immeuble Belle-Vue, Sandervalia, Kaloum',
      hours: 'Lun – Ven · 08h30 – 17h30',
      googleMapsUrl: 'https://maps.google.com/?q=Sandervalia+Kaloum+Conakry',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Salle de réunion confidentielle pour consultations OHADA et comités de direction',
          tag: 'Cabinet Kaloum',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Immeuble de bureaux moderne au cœur du quartier administratif de Sandervalia',
          tag: 'Siège Social',
        },
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Accompagnement juridique et fiscal des opérateurs logistiques et industriels',
          tag: 'Conseil Investisseurs',
        },
      ],
    },
    stats: [
      { value: '5 jours', label: 'Création SARL APIP & RCCM' },
      { value: 'OHADA', label: 'Conformité fiscale & sociale' },
    ],
    highlights: [
      'Dossiers APIP & RCCM gérés de A à Z',
      'Maîtrise complète du Code Général des Impôts',
      'Confidentialité stricte des dossiers clients',
      'Consultations au cabinet ou en visioconférence',
    ],
    services: [
      {
        title: 'Création de Société (SARL, SUARL, SA)',
        description:
          'Rédaction des statuts OHADA, immatriculation APIP, NIF, CNSS et ouverture du dossier bancaire.',
        tag: 'Constitution',
        priceOrNote: 'Dossier prêt en 5 jours',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Comptabilité Mensuelle & Déclarations Fiscales',
        description:
          'Tenue comptable SYSCOHADA, déclarations TVA, RTS, CNSS et liasse fiscale annuelle sans retard.',
        tag: 'Gestion Comptable',
        priceOrNote: 'Forfait PME mensuel',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Droit Social & Contrats Commerciaux',
        description:
          'Rédaction de contrats de travail, règlements intérieurs, baux commerciaux et accords de partenariat.',
        tag: 'Juridique Affaires',
        priceOrNote: 'Revue sous 48h',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Audit & Accompagnement Investisseurs',
        description:
          'Due diligence, obtention d’agréments sectoriels et structuration de filiales en Guinée.',
        tag: 'Advisory',
        priceOrNote: 'Sur rendez-vous',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Fanta Touré',
        roleOrContext: 'Fondatrice cabinet RH',
        neighborhood: 'Sandervalia, Kaloum',
        rating: 5,
        quote:
          'Ma SARL a été immatriculée à l’APIP en 5 jours avec RCCM, NIF et statuts propres. Tout a été expliqué simplement.',
      },
      {
        name: 'Mohamed Lamine Keïta',
        roleOrContext: 'Gérant PME logistique',
        neighborhood: 'Dixinn',
        rating: 5,
        quote:
          'Depuis qu’ils tiennent notre comptabilité mensuelle, nos déclarations CNSS et impôts partent toujours à temps.',
      },
      {
        name: 'Chantal Kouyaté',
        roleOrContext: 'Investisseuse diaspora',
        neighborhood: 'Kipé, Ratoma',
        rating: 5,
        quote:
          'Accompagnement très rassurant en visioconférence pour sécuriser nos baux commerciaux avant notre arrivée à Conakry.',
      },
    ],
    faqs: [
      {
        question: 'Combien de temps prend la création d’une société à Conakry ?',
        answer:
          'Avec un dossier complet (pièce d’identité, casier judiciaire et adresse), l’immatriculation complète APIP + RCCM + NIF prend environ 5 jours ouvrés.',
      },
      {
        question: 'Puis-je créer une entreprise à distance depuis l’étranger ?',
        answer:
          'Oui, nous préparons les procurations et statuts à distance et vous envoyons les originaux scannés avant remise physique à votre représentant.',
      },
      {
        question: 'Proposez-vous un abonnement mensuel pour les petites entreprises ?',
        answer:
          'Oui, nos forfaits PME démarrent sur mesure selon le volume de factures mensuelles et le nombre de salariés déclarés à la CNSS.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Prenez rendez-vous pour votre dossier',
      sectionSubtitle:
        'Choisissez votre besoin juridique ou comptable pour préparer un premier échange confidentiel avec un associé.',
      ctaLabel: 'Prendre rendez-vous sur WhatsApp',
      quickOptionsLabel: 'Objet de la consultation',
      quickOptions: ['Créer une société (APIP)', 'Forfait Comptabilité PME', 'Contrat & Droit social', 'Audit / Agrément'],
      secondaryOptionsLabel: 'Format souhaité',
      secondaryOptions: ['Au cabinet à Kaloum', 'Appel / Visio', 'Audit sur site'],
      items: [
        {
          id: 'con-1',
          title: 'Pack Création SARL / SUARL Clés en Main',
          category: 'Entrepreneurs & Diaspora',
          meta: 'APIP · RCCM · NIF',
          detail: 'Statuts notariés ou sous seing privé, publication légale et remise de tous les originaux.',
          priceOrDelay: 'Délai 5 jours ouvrés',
        },
        {
          id: 'con-2',
          title: 'Conformité Sociale & Fiscale PME',
          category: 'Suivi Mensuel',
          meta: 'CNSS · RTS · TVA',
          detail: 'Fini les pénalités de retard : calendrier fiscal suivi et bulletins de paie mensuels.',
          priceOrDelay: 'Bilan trimestriel inclus',
        },
        {
          id: 'con-3',
          title: 'Secrétariat Juridique Annuel',
          category: 'Gouvernance OHADA',
          meta: 'Assemblées & PV',
          detail: 'Tenue des registres, procès-verbaux d’assemblée générale et modifications statutaires.',
          priceOrDelay: 'Accompagnement annuel',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.conseil,
    showVitflowPreviewBar: true,
  },

  clinique: {
    isLiveClient: false,
    categoryId: 'clinique',
    themeStyle: 'modern-clinical',
    heroVariant: 'split-card',
    headerVariant: 'top-utility-strip',
    sectionOrder: 'services-first',
    cardVariant: 'elevated-glass',
    accentStyle: 'silver-modern',
    palette: {
      primary: '#0F766E',
      secondary: '#164E63',
      accent: '#0284C7',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'modern-clinical',
      heroVariant: 'split-card',
      headerVariant: 'top-utility-strip',
      sectionOrder: 'services-first',
      cardVariant: 'elevated-glass',
      accentStyle: 'silver-modern',
      palette: {
        primary: '#0F766E',
        secondary: '#164E63',
        accent: '#0284C7',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Polyclinique Espoir de Taouyah',
      shortName: 'Clinique Espoir',
      tagline: 'Soins médicaux de proximité, maternité et laboratoire d’analyses 24h/24',
      description:
        'Une équipe de médecins généralistes, pédiatres, gynécologues et biologistes vous accueille dans un cadre propre, climatisé et apaisant au cœur de Taouyah.',
      badgeText: 'Urgences & Laboratoire 24/7',
      establishedYear: '2017',
    },
    contact: {
      whatsapp: '+224625114488',
      phoneDisplay: '+224 625 11 44 88',
      email: 'accueil@clinique-espoir-gn.com',
      neighborhood: 'Taouyah, Ratoma',
      city: 'Conakry',
      address: 'Rue de la Mosquée, à 100m du Carrefour Taouyah, Ratoma',
      hours: 'Ouvert 24h/24 · 7j/7 (Urgences & Maternité)',
      googleMapsUrl: 'https://maps.google.com/?q=Taouyah+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
          caption: 'Accueil patients climatisé et cabinet médical de consultation à Taouyah',
          tag: 'Consultations',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Bâtiment moderne accessible 24h/24 avec groupe et autonomie complète',
          tag: 'Clinique Taouyah',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Coordination médicale et remise confidentielle des bilans sur WhatsApp',
          tag: 'Suivi Patient',
        },
      ],
    },
    stats: [
      { value: '24h/24', label: 'Urgences, garde & maternité' },
      { value: '1h–3h', label: 'Résultats labo sur WhatsApp' },
    ],
    highlights: [
      'Médecins de garde présents 24h/24',
      'Résultats de laboratoire envoyés sur WhatsApp',
      'Échographie 3D/4D et suivi grossesse complet',
      'Prise en charge assurances & entreprises',
    ],
    services: [
      {
        title: 'Médecine Générale & Pédiatrie',
        description:
          'Consultations adultes et enfants sans longue attente, vaccinations et suivi des maladies chroniques.',
        tag: 'Consultations',
        priceOrNote: 'Tous les jours 08h – 20h',
        imageUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      },
      {
        title: 'Gynécologie, Obstétrique & Maternité',
        description:
          'Suivi prénatal, échographies morphologiques, accouchement sécurisé et chambres individuelles climatisées.',
        tag: 'Pôle Mère-Enfant',
        priceOrNote: 'Sage-femme 24h/24',
        imageUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      },
      {
        title: 'Laboratoire d’Analyses Biomédicales',
        description:
          'Bilans sanguins complets, paludisme, typhoïde, glycémie, bilan prénatal et hépatites avec automate moderne.',
        tag: 'Labo Express',
        priceOrNote: 'Résultats en 1h à 3h',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Cardiologie & Échographie',
        description:
          'Électrocardiogramme (ECG), prise en charge de l’hypertension artérielle et échographies abdominales.',
        tag: 'Spécialités',
        priceOrNote: 'Sur rendez-vous',
        imageUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Hadja Ramatoulaye Diallo',
        roleOrContext: 'Maman & patiente',
        neighborhood: 'Taouyah, Ratoma',
        rating: 5,
        quote:
          'Accueil très humain en pédiatrie à 22h pour mon fils. Le médecin nous a rassurés et le bilan sanguin est sorti en moins d’une heure.',
      },
      {
        name: 'Nadia Soumah',
        roleOrContext: 'Suivi maternité',
        neighborhood: 'Kipé, Ratoma',
        rating: 5,
        quote:
          'Chambres propres, calmes et climatisées. Toute l’équipe de la maternité a été attentive du premier trimestre jusqu’à la sortie.',
      },
      {
        name: 'Dr. Boubacar Baldé',
        roleOrContext: 'Patient bilan annuel',
        neighborhood: 'Dixinn',
        rating: 5,
        quote:
          'Prélèvement dès 7h30 sans attente et résultats PDF reçus directement sur WhatsApp avant midi.',
      },
    ],
    faqs: [
      {
        question: 'Faut-il prendre rendez-vous avant de venir pour une urgence ou une analyse ?',
        answer:
          'Non, les urgences et le laboratoire accueillent sans rendez-vous 24h/24. Pour les spécialistes (gynécologue, cardiologue), vous pouvez réserver votre créneau sur WhatsApp.',
      },
      {
        question: 'Acceptez-vous les assurances santé d’entreprise ?',
        answer:
          'Oui, nous travaillons avec les principales mutuelles et assurances santé de Conakry (NSIA, Lanala, Saham/Sanlam, Sonam) ainsi que les conventions entreprises.',
      },
      {
        question: 'À quelle heure venir pour un bilan sanguin à jeun ?',
        answer:
          'Notre salle de prélèvement est ouverte dès 07h00 du matin, 7 jours sur 7, avec envoi sécurisé des résultats par PDF.',
      },
    ],
    sectorExtra: {
      mode: 'specialty-checker',
      sectionTitle: 'Spécialités médicales & horaires de consultation',
      sectionSubtitle:
        'Vérifiez la disponibilité du service souhaité et réservez votre créneau ou bilan directement sur WhatsApp.',
      ctaLabel: 'Prendre rendez-vous sur WhatsApp',
      quickOptionsLabel: 'Filtrer par pôle',
      quickOptions: ['Tous', 'Urgences & Général', 'Mère & Enfant', 'Analyses & Imagerie'],
      items: [
        {
          id: 'cli-1',
          title: 'Service des Urgences & Soins Infirmiers',
          category: 'Urgences & Général',
          meta: 'Médecin de garde sur place',
          detail: 'Accueil immédiat fièvres, perfusions, pansements, petites sutures et stabilisation.',
          priceOrDelay: '24h/24 · 7j/7',
          availability: 'Disponible maintenant',
        },
        {
          id: 'cli-2',
          title: 'Consultation Pédiatrique',
          category: 'Mère & Enfant',
          meta: 'Dr. Barry & équipe',
          detail: 'Suivi nourrisson, fièvres de l’enfant, carnet vaccinal et conseils nutrition.',
          priceOrDelay: 'Lun – Sam · 09h – 17h',
          availability: 'Sur RDV ou sans RDV',
        },
        {
          id: 'cli-3',
          title: 'Maternité & Échographie Obstétricale',
          category: 'Mère & Enfant',
          meta: 'Salles d’accouchement équipées',
          detail: 'Suivi mensuel de grossesse et échographie 3D avec compte-rendu détaillé.',
          priceOrDelay: 'Garde 24h/24',
          availability: 'Chambres privées libres',
        },
        {
          id: 'cli-4',
          title: 'Bilan de Santé Complet & Prélèvement',
          category: 'Analyses & Imagerie',
          meta: 'À jeun dès 07h00',
          detail: 'NFS, glycémie, bilan rénal/hépatique, lipides. Résultats confidentiels par PDF WhatsApp.',
          priceOrDelay: '07h00 – 19h00',
          availability: 'Résultat le jour même',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.clinique,
    showVitflowPreviewBar: true,
  },

  pharmacie: {
    isLiveClient: false,
    categoryId: 'pharmacie',
    themeStyle: 'modern-clinical',
    heroVariant: 'minimal-directory',
    headerVariant: 'floating-pill',
    sectionOrder: 'offers-first',
    cardVariant: 'soft-tinted',
    accentStyle: 'silver-modern',
    palette: {
      primary: '#15803D',
      secondary: '#115E59',
      accent: '#0EA5E9',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'modern-clinical',
      heroVariant: 'minimal-directory',
      headerVariant: 'floating-pill',
      sectionOrder: 'offers-first',
      cardVariant: 'soft-tinted',
      accentStyle: 'silver-modern',
      palette: {
        primary: '#15803D',
        secondary: '#115E59',
        accent: '#0EA5E9',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Pharmacie Centrale de Dixinn',
      shortName: 'Pharmacie Dixinn',
      tagline: 'Médicaments certifiés, chaîne du froid garantie et conseil pharmaceutique',
      description:
        'Située près de l’Université de Conakry à Dixinn, notre officine vous garantit des spécialités authentiques conservées sous température contrôlée, avec vérification d’ordonnance par photo sur WhatsApp.',
      badgeText: 'Officine Agréée Conakry',
      establishedYear: '2012',
    },
    contact: {
      whatsapp: '+224622980140',
      phoneDisplay: '+224 622 98 01 40',
      email: 'ordonnance@pharmaciedixinn.gn',
      neighborhood: 'Dixinn Terrasse',
      city: 'Conakry',
      address: 'Route Donka, face au rond-point Dixinn Terrasse, Conakry',
      hours: 'Lun – Dim · 07h30 – 22h30 (Garde selon planning)',
      googleMapsUrl: 'https://maps.google.com/?q=Dixinn+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      secondaryUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
          caption: 'Espace conseil pharmaceutique et délivrance d’ordonnances à Dixinn',
          tag: 'Officine & Conseil',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Alimentation solaire continue garantissant la chaîne du froid 24h/24',
          tag: 'Chaîne du Froid',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Accès direct sur la route de Donka face au carrefour Dixinn Terrasse',
          tag: 'Façade Dixinn',
        },
      ],
    },
    stats: [
      { value: '10 min', label: 'Réponse ordonnance WhatsApp' },
      { value: '2°C–8°C', label: 'Chaîne du froid 24h/24 solaire' },
    ],
    highlights: [
      'Vérification de disponibilité par photo WhatsApp',
      'Chaîne du froid stricte (insulines & vaccins)',
      'Espace bébé, dermo-cosmétique et tensiomètres',
      'Prise de tension artérielle gratuite sur place',
    ],
    services: [
      {
        title: 'Envoi d’Ordonnance par WhatsApp',
        description:
          'Envoyez la photo de votre ordonnance avant de vous déplacer : nous confirmons la disponibilité et préparons le panier.',
        tag: 'Gain de temps',
        priceOrNote: 'Réponse en 10 min',
        imageUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      },
      {
        title: 'Médicaments Spécialisés & Chaîne du Froid',
        description:
          'Approvisionnement officiel auprès des grossistes agréés, insulines, vaccins et traitements chroniques.',
        tag: 'Qualité Certifiée',
        priceOrNote: 'Traçabilité lot garantie',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Puériculture & Parapharmacie',
        description:
          'Laits infantiles, soins pédiatriques, dermocosmétique adaptée aux peaux sensibles et compléments.',
        tag: 'Bébé & Peau',
        priceOrNote: 'Conseil docteur en pharmacie',
        imageUrl: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Salematou Diallo',
        roleOrContext: 'Cliente régulière',
        neighborhood: 'Dixinn Terrasse',
        rating: 5,
        quote:
          'J’envoie toujours la photo de l’ordonnance sur WhatsApp avant de quitter Donka. Quand j’arrive au comptoir, tout est prêt et chiffré.',
      },
      {
        name: 'Lansana Conté',
        roleOrContext: 'Patient suivi diabète',
        neighborhood: 'Bellevue, Dixinn',
        rating: 5,
        quote:
          'L’insuline est toujours bien conservée au frais avec groupe de secours. Personnel aimable qui explique bien les doses.',
      },
      {
        name: 'Aminata Cissé',
        roleOrContext: 'Jeune maman',
        neighborhood: 'Camayenne',
        rating: 5,
        quote:
          'Grand choix de laits infantiles authentiques et vrais conseils de pharmacien sur place pour les soins bébé.',
      },
    ],
    faqs: [
      {
        question: 'Comment envoyer mon ordonnance avant de passer à la pharmacie ?',
        answer:
          'Prenez une photo lisible de l’ordonnance et envoyez-la sur notre WhatsApp. Nous vous confirmons les produits en stock et le montant total en 10 minutes.',
      },
      {
        question: 'Comment garantissez-vous la chaîne du froid malgré les coupures de courant ?',
        answer:
          'Nos réfrigérateurs médicaux sont reliés en permanence à un système solaire hybride + groupe électrogène avec contrôle continu de température.',
      },
      {
        question: 'Acceptez-vous le paiement par Orange Money ?',
        answer:
          'Oui, vous pouvez régler en espèces, par Orange Money ou par carte bancaire au comptoir.',
      },
    ],
    sectorExtra: {
      mode: 'specialty-checker',
      sectionTitle: 'Services d’officine & rayons disponibles',
      sectionSubtitle:
        'Consultez nos rayons et vérifiez immédiatement si votre produit est en stock avant de passer à Dixinn.',
      ctaLabel: 'Vérifier mon ordonnance sur WhatsApp',
      quickOptionsLabel: 'Rayon',
      quickOptions: ['Tous', 'Ordonnance & Soins', 'Bébé & Maternité', 'Matériel Médical'],
      items: [
        {
          id: 'pha-1',
          title: 'Préparation d’Ordonnance Express',
          category: 'Ordonnance & Soins',
          meta: 'Comptoir prioritaire',
          detail: 'Votre sachet est prêt à votre arrivée avec explication claire des prises.',
          priceOrDelay: '07h30 – 22h30',
          availability: 'En stock / Sur commande 24h',
        },
        {
          id: 'pha-2',
          title: 'Contrôle Tension & Glycémie Capillaire',
          category: 'Ordonnance & Soins',
          meta: 'Espace confidentialité',
          detail: 'Mesure rapide sans rendez-vous et suivi de votre carnet tensionnel.',
          priceOrDelay: 'Tous les jours',
          availability: 'Sans rendez-vous',
        },
        {
          id: 'pha-3',
          title: 'Laits Infantiles 1er/2e Âge & Soins Bébé',
          category: 'Bébé & Maternité',
          meta: 'Conservation climatisée',
          detail: 'Gammes pédiatriques complètes, thermomètres sans contact et solutions de réhydratation.',
          priceOrDelay: 'Stock permanent',
          availability: 'Disponible',
        },
        {
          id: 'pha-4',
          title: 'Tensiomètres Brassard & Lecteurs Glycémie',
          category: 'Matériel Médical',
          meta: 'Garantie fabricant',
          detail: 'Appareils calibrés avec démonstration d’utilisation au comptoir.',
          priceOrDelay: 'Stock disponible',
          availability: 'Disponible',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.pharmacie,
    showVitflowPreviewBar: true,
  },

  hotel: {
    isLiveClient: false,
    categoryId: 'hotel',
    themeStyle: 'warm-hospitality',
    heroVariant: 'full-banner',
    headerVariant: 'centered-crest',
    sectionOrder: 'offers-first',
    cardVariant: 'elevated-glass',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#2C1E16',
      secondary: '#4A3222',
      accent: '#C58940',
      surfaceMode: 'dark',
    },
    design: {
      themeStyle: 'warm-hospitality',
      heroVariant: 'full-banner',
      headerVariant: 'centered-crest',
      sectionOrder: 'offers-first',
      cardVariant: 'elevated-glass',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#2C1E16',
        secondary: '#4A3222',
        accent: '#C58940',
        surfaceMode: 'dark',
      },
    },
    language: 'fr',
    brand: {
      name: 'Résidence Corniche Kipé',
      shortName: 'Résidence Corniche',
      tagline: 'Suites meublées vue océan, calme et fibre optique au cœur de Kipé',
      description:
        'Pensée pour les voyageurs d’affaires, missions ONG et séjours familiaux à Conakry : appartements spacieux avec cuisine équipée, groupe électrogène automatique et sécurité 24h/24.',
      badgeText: 'Appart-Hôtel & Suites',
      establishedYear: '2020',
    },
    contact: {
      whatsapp: '+224628770055',
      phoneDisplay: '+224 628 77 00 55',
      email: 'reservation@residencecorniche-gn.com',
      neighborhood: 'Kipé Centre Émetteur',
      city: 'Conakry',
      address: 'Rue de la Corniche, à 3 min de Prima Center, Kipé, Conakry',
      hours: 'Réception ouverte 24h/24 · 7j/7',
      googleMapsUrl: 'https://maps.google.com/?q=Kipe+Centre+Emetteur+Conakry',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
          caption: 'Terrasse panoramique vue océan pour petits-déjeuners et dîners au coucher du soleil',
          tag: 'Terrasse Océan',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Architecture contemporaine sécurisée avec piscine et jardins arborés à Kipé',
          tag: 'La Résidence',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Salle de réunion équipée et connexion fibre dédiée pour vos missions d’affaires',
          tag: 'Espace Business',
        },
      ],
    },
    stats: [
      { value: 'Fibre 24/7', label: 'Énergie continue & Wi-Fi pro' },
      { value: '3 min', label: 'De Prima Center à Kipé' },
    ],
    highlights: [
      'Électricité 24/7 + Eau chaude & Climatisation',
      'Fibre optique haut débit dans chaque suite',
      'Transfert Aéroport Gbessia sur demande',
      'Tarifs dégressifs dès 7 nuits ou au mois',
    ],
    services: [
      {
        title: 'Suites & Appartements Meublés',
        description:
          'Studios exécutifs, appartements 2 pièces et suites 3 pièces avec ménage inclus 3 fois par semaine.',
        tag: 'Court & Long Séjour',
        priceOrNote: 'Dès 650 000 GNF / nuit',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Navette Aéroport & Chauffeur Privé',
        description:
          'Accueil personnalisé à la sortie de l’aéroport Ahmed Sékou Touré et trajets vers Kaloum.',
        tag: 'Mobilité',
        priceOrNote: 'Sur réservation WhatsApp',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Salle de Réunion & Petit-Déjeuner',
        description:
          'Espace calme climatisé jusqu’à 14 personnes avec écran et pauses-café pour vos rendez-vous pro.',
        tag: 'Business',
        priceOrNote: 'Inclus pour résidents (café)',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Marc-Antoine Delacroix',
        roleOrContext: 'Consultant mission 3 semaines',
        neighborhood: 'Kipé, Ratoma',
        rating: 5,
        quote:
          'Wi-Fi fibre stable pour mes visioconférences, électricité continue sans coupure et vue très apaisante sur l’océan depuis le balcon.',
      },
      {
        name: 'Djenabou Bah',
        roleOrContext: 'Séjour familial diaspora',
        neighborhood: 'Kipé Centre Émetteur',
        rating: 5,
        quote:
          'Nous avons loué la suite 2 chambres pendant deux semaines. Propreté irréprochable, cuisine pratique et gardiens très prévenants.',
      },
      {
        name: 'Cheick Tidiane Traoré',
        roleOrContext: 'Directeur régional',
        neighborhood: 'Kaloum / Kipé',
        rating: 5,
        quote:
          'Le chauffeur m’attendait à l’heure à l’aéroport malgré un vol retardé tard dans la nuit. Mon adresse habituelle à Conakry.',
      },
    ],
    faqs: [
      {
        question: 'L’électricité et le Wi-Fi fonctionnent-ils 24h/24 ?',
        answer:
          'Oui, la résidence dispose d’un groupe électrogène à bascule automatique en moins de 10 secondes et d’une connexion fibre optique dédiée dans chaque suite.',
      },
      {
        question: 'Proposez-vous des tarifs mensuels pour les missions longues ?',
        answer:
          'Oui, des réductions de 15% à 25% s’appliquent automatiquement pour les séjours de 7 nuits et plus ou les contrats mensuels d’entreprise.',
      },
      {
        question: 'Comment réserver la navette depuis l’aéroport de Gbessia ?',
        answer:
          'Envoyez-nous simplement votre numéro de vol et votre heure d’arrivée sur WhatsApp lors de la réservation de votre suite.',
      },
    ],
    sectorExtra: {
      mode: 'showcase-booking',
      sectionTitle: 'Nos hébergements & disponibilités',
      sectionSubtitle:
        'Choisissez la formule adaptée à votre séjour à Conakry et vérifiez la disponibilité instantanément sur WhatsApp.',
      ctaLabel: 'Vérifier les disponibilités',
      quickOptionsLabel: 'Catégorie',
      quickOptions: ['Toutes', 'Court Séjour', 'Long Séjour / Mission', 'Services Inclus'],
      items: [
        {
          id: 'hot-1',
          title: 'Studio Exécutif Climatisation & Balcon',
          category: 'Court Séjour',
          meta: '38 m² · Lit King · Wi-Fi Fibre',
          detail: 'Idéal voyageur solo ou mission courte, coin bureau ergonomique et kitchenette équipée.',
          priceOrDelay: '650 000 GNF / nuit',
        },
        {
          id: 'hot-2',
          title: 'Appartement 1 Chambre Salon — Vue Mer',
          category: 'Long Séjour / Mission',
          meta: '62 m² · Cuisine complète · Machine à laver',
          detail: 'Salon séparé pour recevoir vos partenaires, balcon face à la brise marine de Kipé.',
          priceOrDelay: '950 000 GNF / nuit (tarif mensuel)',
        },
        {
          id: 'hot-3',
          title: 'Suite Familiale 2 Chambres + Terrasse',
          category: 'Long Séjour / Mission',
          meta: '95 m² · 2 salles de bain · Parking privé',
          detail: 'Parfait pour familles ou équipes en déplacement à Conakry, sécurité 24h/24.',
          priceOrDelay: '1 350 000 GNF / nuit',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.hotel,
    showVitflowPreviewBar: true,
  },

  voyage: {
    isLiveClient: false,
    categoryId: 'voyage',
    themeStyle: 'warm-hospitality',
    heroVariant: 'showcase-grid',
    headerVariant: 'floating-pill',
    sectionOrder: 'offers-first',
    cardVariant: 'elevated-glass',
    accentStyle: 'balanced-metallic',
    palette: {
      primary: '#0C4A6E',
      secondary: '#1E3A5F',
      accent: '#E07A5F',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'warm-hospitality',
      heroVariant: 'showcase-grid',
      headerVariant: 'floating-pill',
      sectionOrder: 'offers-first',
      cardVariant: 'elevated-glass',
      accentStyle: 'balanced-metallic',
      palette: {
        primary: '#0C4A6E',
        secondary: '#1E3A5F',
        accent: '#E07A5F',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Sily Évasion & Billetterie',
      shortName: 'Sily Évasion',
      tagline: 'Billets d’avion au meilleur tarif, assistance visa et séjours en Guinée',
      description:
        'Votre agence de proximité à Lambanyi pour réserver vos vols Conakry – Paris, Istanbul, Dubaï, Dakar ou Abidjan, avec paiement flexible en agence ou Mobile Money et assistance 7j/7 avant le départ.',
      badgeText: 'Billetterie & Tourisme',
      establishedYear: '2018',
    },
    contact: {
      whatsapp: '+224626883109',
      phoneDisplay: '+224 626 88 31 09',
      email: 'billets@silyevasion.gn',
      neighborhood: 'Lambanyi, Ratoma',
      city: 'Conakry',
      address: 'Route de Lambanyi, près du Carrefour Nongo, Conakry',
      hours: 'Lun – Sam · 08h30 – 19h00',
      googleMapsUrl: 'https://maps.google.com/?q=Lambanyi+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      secondaryUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
          caption: 'Séjours balnéaires, hôtels partenaires et évasion aux Îles de Loos',
          tag: 'Tourisme & Séjours',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Comptoir billetterie et préparation des dossiers visas à Lambanyi',
          tag: 'Agence Lambanyi',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Excursions guidées en 4x4 climatisé vers Dalaba et le Fouta-Djalon',
          tag: 'Circuits Guinée',
        },
      ],
    },
    stats: [
      { value: '15 min', label: 'Devis vol & PNR par WhatsApp' },
      { value: '7j/7', label: 'Assistance bagages & visas' },
    ],
    highlights: [
      'Émission de billets immédiate (Air France, RAM, Turkish, Brussels)',
      'Modification & suivi bagages sans stress',
      'Montage dossier visa Schengen, Canada, Dubaï & Omra',
      'Excursions Îles de Loos & Fouta-Djalon',
    ],
    services: [
      {
        title: 'Billetterie Aérienne Toutes Compagnies',
        description:
          'Comparatif transparent sur place ou par WhatsApp, réservation siège et gestion des excédents bagages.',
        tag: 'Vols Internationaux',
        priceOrNote: 'Devis gratuit en 15 min',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Assistance Dossiers Visa & Assurances',
        description:
          'Réservation d’hôtel confirmée, attestation d’assurance voyage agréée et prise de rendez-vous consulaire.',
        tag: 'Formalités',
        priceOrNote: 'Dossier vérifié complet',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
      {
        title: 'Circuits Guinée & Week-ends Îles de Loos',
        description:
          'Escapades organisées vers Kassa, Roume, Dalaba et les chutes de Kambadaga avec guide local.',
        tag: 'Découverte Guinée',
        priceOrNote: 'Groupes & familles',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Binta Diallo',
        roleOrContext: 'Voyageuse Conakry–Paris',
        neighborhood: 'Lambanyi, Ratoma',
        rating: 5,
        quote:
          'Ils m’ont trouvé un tarif Air France bien meilleur que celui vu en ligne et géré mon changement de date de retour en 20 minutes par WhatsApp.',
      },
      {
        name: 'Mory Sacko',
        roleOrContext: 'Commerçant import',
        neighborhood: 'Madina / Nongo',
        rating: 5,
        quote:
          'Dossier visa Dubaï bouclé proprement et billet Turkish avec 2 bagages soute de 23 kg inclus pour mes déplacements professionnels.',
      },
      {
        name: 'Hélène Lamah',
        roleOrContext: 'Excursion Fouta-Djalon',
        neighborhood: 'Kipé',
        rating: 5,
        quote:
          'Week-end magnifique en famille à Dalaba et aux chutes. Chauffeur prudent, auberge réservée à l’avance et zéro stress.',
      },
    ],
    faqs: [
      {
        question: 'Puis-je réserver un billet d’avion sans me déplacer jusqu’à l’agence ?',
        answer:
          'Oui, envoyez la photo de votre passeport et vos dates souhaitées sur WhatsApp. Vous recevez l’itinéraire tarifé puis le billet électronique dès validation du paiement.',
      },
      {
        question: 'Fournissez-vous l’assurance voyage exigée pour les visas ?',
        answer:
          'Oui, nous éditons immédiatement les attestations d’assurance rapatriement conformes pour l’espace Schengen, la Turquie, Dubaï et l’Amérique du Nord.',
      },
      {
        question: 'Comment se passent les modifications de date après achat ?',
        answer:
          'Vous nous écrivez simplement sur WhatsApp avec votre référence PNR et nous calculons immédiatement les frais éventuels de la compagnie.',
      },
    ],
    sectorExtra: {
      mode: 'showcase-booking',
      sectionTitle: 'Lignes populaires & formules du moment',
      sectionSubtitle:
        'Consultez nos départs fréquents au départ de Conakry et demandez le tarif exact à vos dates par WhatsApp.',
      ctaLabel: 'Demander ce tarif sur WhatsApp',
      quickOptionsLabel: 'Destination',
      quickOptions: ['Toutes', 'Europe & Maghreb', 'Afrique de l’Ouest', 'Tourisme Guinée'],
      items: [
        {
          id: 'voy-1',
          title: 'Conakry (CKY) ⇄ Paris / Bruxelles',
          category: 'Europe & Maghreb',
          meta: 'Air France · Brussels Airlines · RAM',
          detail: 'Vols directs ou 1 escale courte, 2 bagages soute 23 kg inclus selon compagnie.',
          priceOrDelay: 'Tarif selon dates',
        },
        {
          id: 'voy-2',
          title: 'Conakry (CKY) ⇄ Istanbul / Dubaï',
          category: 'Europe & Maghreb',
          meta: 'Turkish Airlines · Emirates / FlyDubai',
          detail: 'Très demandé pour les voyages d’affaires et achats marchands. Assistance visa incluse.',
          priceOrDelay: 'Départs quotidiens',
        },
        {
          id: 'voy-3',
          title: 'Conakry ⇄ Dakar / Abidjan / Bamako',
          category: 'Afrique de l’Ouest',
          meta: 'Asky · Air Côte d’Ivoire · Air Sénégal',
          detail: 'Billets flexibles pour missions professionnelles et déplacements familiaux.',
          priceOrDelay: 'Émission immédiate',
        },
        {
          id: 'voy-4',
          title: 'Week-end Fouta-Djalon (Dalaba & Chutes)',
          category: 'Tourisme Guinée',
          meta: '3 jours / 2 nuits · Tout compris',
          detail: 'Transport 4x4 climatisé, hébergement de charme et visites guidées des chutes.',
          priceOrDelay: 'Départ chaque vendredi',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.voyage,
    showVitflowPreviewBar: true,
  },

  restaurant: {
    isLiveClient: false,
    categoryId: 'restaurant',
    themeStyle: 'warm-hospitality',
    heroVariant: 'split-card',
    headerVariant: 'clean-bar',
    sectionOrder: 'offers-first',
    cardVariant: 'soft-tinted',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#7C2D12',
      secondary: '#582F1E',
      accent: '#D97706',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'warm-hospitality',
      heroVariant: 'split-card',
      headerVariant: 'clean-bar',
      sectionOrder: 'offers-first',
      cardVariant: 'soft-tinted',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#7C2D12',
        secondary: '#582F1E',
        accent: '#D97706',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Table du Kaloum & Traiteur',
      shortName: 'Table du Kaloum',
      tagline: 'Cuisine guinéenne raffinée, grillades au feu de bois et service traiteur pro',
      description:
        'À deux pas des ministères et banques de Kaloum, savourez nos plats du jour généreux, poissons braisés frais de Boulbinet et coffrets déjeuner livrés chauds à votre bureau.',
      badgeText: 'Restaurant & Traiteur Conakry',
      establishedYear: '2019',
    },
    contact: {
      whatsapp: '+224623447890',
      phoneDisplay: '+224 623 44 78 90',
      email: 'commandes@tabledukaloum.gn',
      neighborhood: 'Boulbinet, Kaloum',
      city: 'Conakry',
      address: 'Rue KA 024, près du Port de Pêche de Boulbinet, Kaloum',
      hours: 'Lun – Dim · 11h00 – 23h00',
      googleMapsUrl: 'https://maps.google.com/?q=Boulbinet+Kaloum+Conakry',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
          caption: 'Poissons braisés frais de Boulbinet, fruits de mer et pâtisseries sur terrasse',
          tag: 'Cuisine & Grillades',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Cadre convivial climatisé et terrasse ombragée à deux pas de Kaloum',
          tag: 'Salle & Terrasse',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Coffrets déjeuners d’affaires et buffets séminaires livrés chauds',
          tag: 'Traiteur Pro',
        },
      ],
    },
    stats: [
      { value: '30 min', label: 'Livraison bureaux à Kaloum' },
      { value: '300 conv.', label: 'Capacité traiteur événements' },
    ],
    highlights: [
      'Poissons frais du matin de Boulbinet',
      'Livraison rapide bureaux à Kaloum (30 min)',
      'Salle climatisée + terrasse ombragée',
      'Buffets séminaires, mariages et baptêmes',
    ],
    services: [
      {
        title: 'Déjeuners d’Affaires & Salle Climatisée',
        description:
          'Accueil calme et service soigné pour vos repas entre collègues ou avec vos partenaires de passage.',
        tag: 'Sur Place',
        priceOrNote: 'Plats dès 65 000 GNF',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
      {
        title: 'Livraison Plateaux Repas Entreprises',
        description:
          'Commandes groupées pour banques, cabinets et ONG avec emballage propre et ponctualité garantie.',
        tag: 'Livraison Kaloum',
        priceOrNote: 'Menu hebdomadaire WhatsApp',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Service Traiteur & Pâtisserie Événementielle',
        description:
          'Pauses-café, buffets chauds/froids, mini-salés et gâteaux sur mesure pour 20 à 300 convives.',
        tag: 'Événements',
        priceOrNote: 'Devis traiteur sous 24h',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Fodé Moussa Sylla',
        roleOrContext: 'Cadre bancaire',
        neighborhood: 'Almamya, Kaloum',
        rating: 5,
        quote:
          'Notre cantine préférée pour nos déjeuners d’équipe. Le capitaine braisé est toujours frais et les coffrets arrivent chauds avant 12h45.',
      },
      {
        name: 'Mariam Kaba',
        roleOrContext: 'Responsable événements',
        neighborhood: 'Boulbinet, Kaloum',
        rating: 5,
        quote:
          'Nous avons commandé les pauses-café et le buffet de notre séminaire de 60 personnes : présentation soignée et service discret.',
      },
      {
        name: 'Alseny Camara',
        roleOrContext: 'Habitué du soir',
        neighborhood: 'Coleah',
        rating: 5,
        quote:
          'Terrasse très agréable le soir, jus de gingembre maison bien relevé et riz au gras généreux.',
      },
    ],
    faqs: [
      {
        question: 'Livrez-vous les déjeuners dans les bureaux hors de Kaloum ?',
        answer:
          'Nous livrons gratuitement à Kaloum en 30 minutes, et par moto-coursier à Dixinn, Bellevue et Ratoma pour toute commande de 3 plats ou plus.',
      },
      {
        question: 'Combien de temps à l’avance faut-il commander un buffet traiteur ?',
        answer:
          'Pour les coffrets séminaires (10 à 40 personnes), prévenez-nous la veille. Pour les cérémonies de 50 à 300 personnes, l’idéal est 4 à 7 jours à l’avance.',
      },
      {
        question: 'Peut-on payer à la livraison ou par Orange Money ?',
        answer:
          'Oui, paiement accepté en espèces à la livraison, par Orange Money ou par virement pour les facturations mensuelles d’entreprises.',
      },
    ],
    sectorExtra: {
      mode: 'showcase-booking',
      sectionTitle: 'Carte du jour & formules traiteur',
      sectionSubtitle:
        'Sélectionnez votre plat ou formule et passez commande directement sur WhatsApp pour livraison ou table réservée.',
      ctaLabel: 'Commander sur WhatsApp',
      quickOptionsLabel: 'Catégorie',
      quickOptions: ['Tout voir', 'Plats & Grillades', 'Formules Bureau', 'Traiteur & Pâtisserie'],
      items: [
        {
          id: 'res-1',
          title: 'Capitaine Braisé Royal & Attiéké / Alloco',
          category: 'Plats & Grillades',
          meta: 'Poisson frais entier · Sauce verte maison',
          detail: 'Mariné aux épices locales, grillé au charbon de bois et servi avec oignons caramélisés.',
          priceOrDelay: '110 000 GNF',
        },
        {
          id: 'res-2',
          title: 'Riz au Gras Guinéen & Poulet Yassa',
          category: 'Plats & Grillades',
          meta: 'Plat du jour généreux',
          detail: 'Riz parfumé mijoté, poulet fermier mariné au citron vert et légumes fondants.',
          priceOrDelay: '75 000 GNF',
        },
        {
          id: 'res-3',
          title: 'Coffret Déjeuner Entreprise (10+ pers.)',
          category: 'Formules Bureau',
          meta: 'Plat chaud + Jus de bissap ou gingembre',
          detail: 'Livré à 12h30 précises dans vos bureaux à Kaloum ou Dixinn, couverts inclus.',
          priceOrDelay: '85 000 GNF / pers.',
        },
        {
          id: 'res-4',
          title: 'Plateau Pause-Café & Viennoiseries (20 pers.)',
          category: 'Traiteur & Pâtisserie',
          meta: 'Mini-croissants, pastels, jus locaux',
          detail: 'Idéal pour ateliers, réunions de direction et formations en salle.',
          priceOrDelay: '750 000 GNF / plateau',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.restaurant,
    showVitflowPreviewBar: true,
  },

  ecole: {
    isLiveClient: false,
    categoryId: 'ecole',
    themeStyle: 'modern-clinical',
    heroVariant: 'showcase-grid',
    headerVariant: 'top-utility-strip',
    sectionOrder: 'proof-first',
    cardVariant: 'elevated-glass',
    accentStyle: 'silver-modern',
    palette: {
      primary: '#1D4ED8',
      secondary: '#1E3A8A',
      accent: '#0D9488',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'modern-clinical',
      heroVariant: 'showcase-grid',
      headerVariant: 'top-utility-strip',
      sectionOrder: 'proof-first',
      cardVariant: 'elevated-glass',
      accentStyle: 'silver-modern',
      palette: {
        primary: '#1D4ED8',
        secondary: '#1E3A8A',
        accent: '#0D9488',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Groupe Scolaire & Institut Avenir Kipé',
      shortName: 'Institut Avenir',
      tagline: 'Excellence scolaire de la maternelle au baccalauréat et formations pro',
      description:
        'Un campus sécurisé à Kipé combinant programme guinéen renforcé, initiation informatique dès le primaire, laboratoire de sciences et suivi individuel de chaque élève avec les parents.',
      badgeText: 'Inscriptions Ouvertes',
      establishedYear: '2011',
    },
    contact: {
      whatsapp: '+224627556611',
      phoneDisplay: '+224 627 55 66 11',
      email: 'admissions@institutavenir-gn.org',
      neighborhood: 'Kipé Dadia, Ratoma',
      city: 'Conakry',
      address: 'Cité Dadia, 2e rue à droite après le marché de Kipé, Ratoma',
      hours: 'Lun – Ven · 07h30 – 16h30 · Sam · 08h30 – 13h00',
      googleMapsUrl: 'https://maps.google.com/?q=Kipe+Dadia+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Salles de cours lumineuses, ateliers informatiques et encadrement en petits groupes',
          tag: 'Salles & Informatique',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Campus sécurisé et cour arborée accueillant les cycles primaire, collège et lycée',
          tag: 'Campus Kipé',
        },
        {
          url: '/src/assets/images/conakry_medical_health_1796594418414.jpg',
          caption: 'Laboratoire scientifique et infirmerie scolaire pour le bien-être des élèves',
          tag: 'Sciences & Suivi',
        },
      ],
    },
    stats: [
      { value: '96% Bac', label: 'Réussite examens nationaux' },
      { value: '28 max', label: 'Élèves par classe encadrée' },
    ],
    highlights: [
      '96% de réussite au Baccalauréat & BEPC 2025',
      'Classes limitées à 28 élèves maximum',
      'Salle informatique & anglais intensif inclus',
      'Transport scolaire desservant Ratoma & Dixinn',
    ],
    services: [
      {
        title: 'Cycle Primaire & Maternelle Bilingue',
        description:
          'Apprentissage structuré de la lecture, calcul, éveil scientifique et anglais dès le plus jeune âge.',
        tag: 'Fondamental',
        priceOrNote: 'Garderie jusqu’à 16h30',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Collège & Lycée (Sciences Mathématiques / Expérimentales)',
        description:
          'Préparation rigoureuse aux examens nationaux avec devoirs surveillés hebdomadaires et travaux pratiques.',
        tag: 'Secondaire',
        priceOrNote: 'Suivi notes envoyé aux parents',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Formations Certifiantes Soir & Week-End',
        description:
          'Bureautique, comptabilité pratique, anglais professionnel et gestion de projet pour jeunes diplômés.',
        tag: 'Formation Pro',
        priceOrNote: 'Sessions de 3 mois',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Mme Kadiatou Barry',
        roleOrContext: 'Parent d’élèves (CM2 & 9e)',
        neighborhood: 'Kipé Dadia, Ratoma',
        rating: 5,
        quote:
          'Les effectifs réduits font toute la différence. Dès qu’un élève est absent ou baisse dans une matière, la direction appelle les parents.',
      },
      {
        name: 'Mamadou Bhoye Diallo',
        roleOrContext: 'Parent bachelier SM',
        neighborhood: 'Lambanyi, Ratoma',
        rating: 5,
        quote:
          'Mon fils a décroché son Bac Sciences Mathématiques avec mention grâce aux examens blancs mensuels et aux TD encadrés.',
      },
      {
        name: 'Nagnouma Keïta',
        roleOrContext: 'Auditrice formation soir',
        neighborhood: 'Taouyah',
        rating: 5,
        quote:
          'J’ai suivi le certificat Excel et Sage Saari le soir après le travail : formation très pratique qui m’a aidée à trouver mon poste actuel.',
      },
    ],
    faqs: [
      {
        question: 'Quels quartiers sont desservis par le bus scolaire ?',
        answer:
          'Nos minibus desservent Kipé, Taouyah, Ratoma Centre, Nongo, Lambanyi, Kaporo et Dixinn le matin et après les cours.',
      },
      {
        question: 'Quels sont les frais et pièces à fournir pour une nouvelle inscription ?',
        answer:
          'Il faut un extrait de naissance, le dernier bulletin ou relevé de notes et 2 photos. Les frais de scolarité sont payables par trimestre.',
      },
      {
        question: 'Peut-on visiter les salles de classe avant d’inscrire son enfant ?',
        answer:
          'Oui, la direction accueille les parents du lundi au samedi matin pour visiter les classes, la salle informatique et rencontrer les enseignants.',
      },
    ],
    sectorExtra: {
      mode: 'catalog-inquiry',
      sectionTitle: 'Filières & modalités d’inscription',
      sectionSubtitle:
        'Explorez nos cycles d’enseignement et demandez la fiche d’inscription ainsi que la grille des frais de scolarité par WhatsApp.',
      ctaLabel: 'Recevoir le dossier d’inscription',
      quickOptionsLabel: 'Cycle',
      quickOptions: ['Tous', 'Maternelle & Primaire', 'Collège & Lycée', 'Formation Pro'],
      items: [
        {
          id: 'eco-1',
          title: 'Maternelle & Élémentaire (CP à CM2)',
          category: 'Maternelle & Primaire',
          meta: '25 élèves / classe · Cantine en option',
          detail: 'Encadrement attentif, lecture guidée et éveil numérique encadré.',
          priceOrDelay: 'Dossier : extrait + 2 photos',
        },
        {
          id: 'eco-2',
          title: 'Collège (7e à 10e Année — Prépa BEPC)',
          category: 'Collège & Lycée',
          meta: 'Mathématiques & Sciences renforcées',
          detail: 'Soutien scolaire intégré le samedi matin et suivi d’assiduité par SMS/WhatsApp.',
          priceOrDelay: 'Test de niveau gratuit',
        },
        {
          id: 'eco-3',
          title: 'Lycée (11e, 12e & Terminale SM / SE / SS)',
          category: 'Collège & Lycée',
          meta: 'Examens blancs mensuels',
          detail: 'Entraînement intensif aux épreuves du Baccalauréat et orientation universitaire.',
          priceOrDelay: 'Places limitées par série',
        },
        {
          id: 'eco-4',
          title: 'Certificat Informatique & Comptabilité Pratique',
          category: 'Formation Pro',
          meta: 'Cours du soir · 18h00 – 20h30',
          detail: 'Excel avancé, Sage Saari et gestion de caisse sur poste individuel.',
          priceOrDelay: 'Prochaine rentrée chaque mois',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.ecole,
    showVitflowPreviewBar: true,
  },

  immobilier: {
    isLiveClient: false,
    categoryId: 'immobilier',
    themeStyle: 'executive-editorial',
    heroVariant: 'showcase-grid',
    headerVariant: 'clean-bar',
    sectionOrder: 'offers-first',
    cardVariant: 'editorial-bordered',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#1E3A3A',
      secondary: '#2D4F4A',
      accent: '#C28B4E',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'executive-editorial',
      heroVariant: 'showcase-grid',
      headerVariant: 'clean-bar',
      sectionOrder: 'offers-first',
      cardVariant: 'editorial-bordered',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#1E3A3A',
        secondary: '#2D4F4A',
        accent: '#C28B4E',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Guinée Habitat & Patrimoine',
      shortName: 'Guinée Habitat',
      tagline: 'Villas, appartements, bureaux et terrains vérifiés à Conakry',
      description:
        'Agence immobilière et gestion locative transparente à Ratoma et Kaloum. Tous nos terrains et biens à la vente disposent de titres fonciers vérifiés avant toute visite.',
      badgeText: 'Transactions & Gestion Locative',
      establishedYear: '2016',
    },
    contact: {
      whatsapp: '+224624198200',
      phoneDisplay: '+224 624 19 82 00',
      email: 'biens@guineehabitat.com',
      neighborhood: 'Nongo, Ratoma',
      city: 'Conakry',
      address: 'Carrefour Nongo, Immeuble Solidaire 1er étage, Ratoma',
      hours: 'Lun – Sam · 08h30 – 18h00',
      googleMapsUrl: 'https://maps.google.com/?q=Nongo+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      secondaryUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Villas duplex et résidences modernes avec titre foncier vérifié à Ratoma',
          tag: 'Villas & Résidences',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Plateaux de bureaux équipés et vitrés disponibles à Almamya Kaloum',
          tag: 'Bureaux Kaloum',
        },
        {
          url: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
          caption: 'Appartements vue océan avec groupes électrogènes et forages à Kipé',
          tag: 'Standing Corniche',
        },
      ],
    },
    stats: [
      { value: '100% TF', label: 'Titres fonciers audités' },
      { value: '24h', label: 'Organisation visites Conakry' },
    ],
    highlights: [
      'Vérification foncière systématique (TF / Plan)',
      'Biens sélectionnés à Kipé, Nongo, Lambanyi & Kaloum',
      'Gestion locative complète avec versement garanti',
      'Visites accompagnées 6j/7 sans frais d’agence cachés',
    ],
    services: [
      {
        title: 'Location Appartements, Villas & Bureaux',
        description:
          'Biens modernes meublés ou vides avec groupe électrogène, forage et gardiennage dans les quartiers prisés.',
        tag: 'Location',
        priceOrNote: 'Visites organisées sous 24h',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Achat & Vente de Terrains et Maisons',
        description:
          'Accompagnement devant notaire jusqu’à la mutation du titre foncier en toute sécurité.',
        tag: 'Vente Sécurisée',
        priceOrNote: 'Audit titre inclus',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
      {
        title: 'Gestion Locative pour Propriétaires & Diaspora',
        description:
          'Recherche de locataires solvables, encaissement des loyers, entretien courant et rapport mensuel.',
        tag: 'Gestion Mandat',
        priceOrNote: 'Compte-rendu mensuel',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Ibrahima Sory Diallo',
        roleOrContext: 'Propriétaire bailleur',
        neighborhood: 'Nongo, Ratoma',
        rating: 5,
        quote:
          'Ils gèrent mon immeuble de 4 appartements à Nongo depuis 3 ans. Loyers versés régulièrement et interventions plomberie gérées sans me déranger.',
      },
      {
        name: 'Claire Moreau',
        roleOrContext: 'Locataire expatriée',
        neighborhood: 'Kipé Centre',
        rating: 5,
        quote:
          'Appartement trouvé en 48h exactement conforme aux vidéos reçues avant mon arrivée à Conakry, avec groupe et forage fiables.',
      },
      {
        name: 'Sékou Amadou Touré',
        roleOrContext: 'Acquéreur terrain',
        neighborhood: 'Sonfonia Lac',
        rating: 5,
        quote:
          'Vérification du titre foncier effectuée au domaine avant versement et signature propre chez le notaire à Kaloum.',
      },
    ],
    faqs: [
      {
        question: 'Comment vérifiez-vous l’authenticité des terrains à vendre ?',
        answer:
          'Avant toute mise en vente, nous contrôlons le Titre Foncier, le plan de masse et l’absence de litige auprès des services fonciers et du notaire.',
      },
      {
        question: 'Les visites d’appartements sont-elles payantes ?',
        answer:
          'Non, l’accompagnement pour visiter les biens sélectionnés est gratuit. Les honoraires d’agence ne s’appliquent qu’à la signature du bail ou de l’acte.',
      },
      {
        question: 'Pouvez-vous gérer un bien pour un propriétaire vivant à l’étranger ?',
        answer:
          'Oui, nous signons un mandat de gestion clair, sélectionnons des locataires vérifiés et virons les loyers mensuellement avec relevé détaillé.',
      },
    ],
    sectorExtra: {
      mode: 'catalog-inquiry',
      sectionTitle: 'Biens disponibles à Conakry',
      sectionSubtitle:
        'Parcourez une sélection de biens actuellement disponibles et demandez la fiche complète avec photos ou vidéo sur WhatsApp.',
      ctaLabel: 'Planifier une visite sur WhatsApp',
      quickOptionsLabel: 'Type de bien',
      quickOptions: ['Tous', 'Appartements', 'Villas', 'Bureaux & Terrains'],
      items: [
        {
          id: 'imm-1',
          title: 'Appartement F4 Moderne — Kipé Centre',
          category: 'Appartements',
          meta: '3 chambres · 2 SDB · Groupe & Forage',
          detail: 'Résidence calme goudronnée, cuisine équipée, balcon et place de parking couverte.',
          priceOrDelay: '7 500 000 GNF / mois',
        },
        {
          id: 'imm-2',
          title: 'Villa Duplex 5 Pièces avec Cour — Lambanyi',
          category: 'Villas',
          meta: 'Terrain 500 m² · Titre Foncier',
          detail: 'Construction neuve, annexe gardien, grande cour pavée pour 4 véhicules.',
          priceOrDelay: 'Vente ou Location longue durée',
        },
        {
          id: 'imm-3',
          title: 'Plateau Bureaux 220 m² — Almamya Kaloum',
          category: 'Bureaux & Terrains',
          meta: '2e étage · Climatisation · Ascenseur',
          detail: 'Idéal cabinet, banque ou direction générale au cœur du quartier des affaires.',
          priceOrDelay: '18 000 000 GNF / mois',
        },
        {
          id: 'imm-4',
          title: 'Parcelle Viabilisée 600 m² — Sonfonia Lac',
          category: 'Bureaux & Terrains',
          meta: 'Titre Foncier disponible · Accès facile',
          detail: 'Zone résidentielle en plein essor, dossier vérifié prêt pour signature notariale.',
          priceOrDelay: 'Prix sur demande WhatsApp',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.immobilier,
    showVitflowPreviewBar: true,
  },

  auto: {
    isLiveClient: false,
    categoryId: 'auto',
    themeStyle: 'bold-industrial',
    heroVariant: 'split-card',
    headerVariant: 'clean-bar',
    sectionOrder: 'services-first',
    cardVariant: 'accent-framed',
    accentStyle: 'silver-modern',
    palette: {
      primary: '#18181B',
      secondary: '#27272A',
      accent: '#DC2626',
      surfaceMode: 'dark',
    },
    design: {
      themeStyle: 'bold-industrial',
      heroVariant: 'split-card',
      headerVariant: 'clean-bar',
      sectionOrder: 'services-first',
      cardVariant: 'accent-framed',
      accentStyle: 'silver-modern',
      palette: {
        primary: '#18181B',
        secondary: '#27272A',
        accent: '#DC2626',
        surfaceMode: 'dark',
      },
    },
    language: 'fr',
    brand: {
      name: 'Conakry Auto Services & 4x4',
      shortName: 'Conakry Auto',
      tagline: 'Location de 4x4 avec chauffeur, entretien mécanique et pièces d’origine',
      description:
        'Flotte de pick-up et SUV entretenus pour vos déplacements à Conakry et à l’intérieur du pays, accompagnée d’un atelier multi-marques Toyota, Mitsubishi et Hyundai à Coleah.',
      badgeText: 'Location 4x4 & Garage Pro',
      establishedYear: '2017',
    },
    contact: {
      whatsapp: '+224629304560',
      phoneDisplay: '+224 629 30 45 60',
      email: 'parc@conakryauto4x4.com',
      neighborhood: 'Coleah, Matam',
      city: 'Conakry',
      address: 'Route du Niger, près du Stade du 28 Septembre, Coleah',
      hours: 'Lun – Sam · 08h00 – 18h30',
      googleMapsUrl: 'https://maps.google.com/?q=Coleah+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      secondaryUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Flotte de 4x4 Prado & Hilux préparés et baies de révision mécanique à Coleah',
          tag: 'Flotte & Atelier',
        },
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Accueil portuaire et mise à disposition pour missions vers Boké et Kankan',
          tag: 'Missions Intérieures',
        },
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Contrats de flotte mensuels et facturation claire pour ONG et sociétés',
          tag: 'Gestion Flotte',
        },
      ],
    },
    stats: [
      { value: '4x4 Hilux', label: 'Flotte récente & chauffeurs' },
      { value: '2 heures', label: 'Révision rapide à Coleah' },
    ],
    highlights: [
      '4x4 Toyota Prado, Hilux & Land Cruiser récents',
      'Chauffeurs expérimentés routes intérieures',
      'Diagnostic électronique & pièces d’origine Toyota',
      'Facturation mensuelle disponible pour ONG & sociétés',
    ],
    services: [
      {
        title: 'Location 4x4 & Berlines (Avec ou Sans Chauffeur)',
        description:
          'Mise à disposition à la journée, à la semaine ou au mois pour missions Conakry, Kindia, Boké et Kankan.',
        tag: 'Flotte 4x4',
        priceOrNote: 'Dès 850 000 GNF / jour',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Entretien Mécanique & Diagnostic Valise',
        description:
          'Vidange complète, freinage, suspension renforcée, climatisation auto et recherche de pannes.',
        tag: 'Atelier Coleah',
        priceOrNote: 'Devis avant intervention',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
      {
        title: 'Pièces Détachées & Pneumatiques Tout-Terrain',
        description:
          'Filtres, plaquettes, amortisseurs, batteries et pneus 4x4 en stock pour flottes d’entreprises.',
        tag: 'Magasin Pièces',
        priceOrNote: 'Livraison atelier rapide',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Ousmane Tounkara',
        roleOrContext: 'Chef de mission ONG',
        neighborhood: 'Coleah, Matam',
        rating: 5,
        quote:
          'Nous louons deux Toyota Hilux chaque mois pour nos tournées à Mamou et Labé. Véhicules propres, clim au top et chauffeurs ponctuels.',
      },
      {
        name: 'Fodé Bangoura',
        roleOrContext: 'Propriétaire Prado',
        neighborhood: 'Dixinn',
        rating: 5,
        quote:
          'Seul garage où le diagnostic électronique a trouvé ma panne de climatisation sans changer de pièces inutilement.',
      },
      {
        name: 'Hawa Doumbouya',
        roleOrContext: 'Gestionnaire flotte',
        neighborhood: 'Kaloum',
        rating: 5,
        quote:
          'Contrats d’entretien clairs pour nos 6 véhicules de société, avec factures mensuelles propres et pièces Toyota d’origine.',
      },
    ],
    faqs: [
      {
        question: 'Le carburant et le chauffeur sont-ils inclus dans la location de 4x4 ?',
        answer:
          'Nos tarifs journaliers incluent la mise à disposition du véhicule assuré et du chauffeur. Le carburant reste à la charge du client selon le trajet.',
      },
      {
        question: 'Les 4x4 peuvent-ils circuler dans toute la Guinée ?',
        answer:
          'Oui, toute notre flotte Hilux et Prado est préparée pour les pistes de Moyenne-Guinée, Haute-Guinée et Guinée Forestière.',
      },
      {
        question: 'Faut-il prendre rendez-vous pour une révision au garage de Coleah ?',
        answer:
          'Une réservation sur WhatsApp vous garantit une prise en charge immédiate sur pont dès votre arrivée, avec révision bouclée en 2 heures.',
      },
    ],
    sectorExtra: {
      mode: 'catalog-inquiry',
      sectionTitle: 'Véhicules disponibles & forfaits atelier',
      sectionSubtitle:
        'Sélectionnez un véhicule à louer ou une prestation atelier et recevez votre devis immédiat sur WhatsApp.',
      ctaLabel: 'Réserver sur WhatsApp',
      quickOptionsLabel: 'Besoin',
      quickOptions: ['Tous', 'Location 4x4', 'Berline Urbaine', 'Atelier & Pièces'],
      items: [
        {
          id: 'aut-1',
          title: 'Toyota Hilux Double Cabine 4x4',
          category: 'Location 4x4',
          meta: 'Diesel · Climatisation · Chauffeur pro',
          detail: 'Idéal chantiers, missions minières et pistes intérieures. Assurance tous risques incluse.',
          priceOrDelay: '950 000 GNF / jour',
        },
        {
          id: 'aut-2',
          title: 'Toyota Land Cruiser Prado TXL',
          category: 'Location 4x4',
          meta: '7 places · Confort direction',
          detail: 'Véhicule soigné pour délégations, transferts aéroport et déplacements officiels.',
          priceOrDelay: '1 350 000 GNF / jour',
        },
        {
          id: 'aut-3',
          title: 'Berline Compacte Ville (Conakry)',
          category: 'Berline Urbaine',
          meta: 'Boîte auto · Faible consommation',
          detail: 'Parfait pour rendez-vous quotidiens entre Kaloum, Dixinn et Ratoma.',
          priceOrDelay: '550 000 GNF / jour',
        },
        {
          id: 'aut-4',
          title: 'Pack Révision Complète & Clim 4x4',
          category: 'Atelier & Pièces',
          meta: 'Huile synthétique + 3 filtres + Gaz clim',
          detail: 'Prise en charge en 2 heures sur rendez-vous à notre garage de Coleah.',
          priceOrDelay: 'Sur devis selon modèle',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.auto,
    showVitflowPreviewBar: true,
  },

  quincaillerie: {
    isLiveClient: false,
    categoryId: 'quincaillerie',
    themeStyle: 'bold-industrial',
    heroVariant: 'minimal-directory',
    headerVariant: 'top-utility-strip',
    sectionOrder: 'offers-first',
    cardVariant: 'editorial-bordered',
    accentStyle: 'balanced-metallic',
    palette: {
      primary: '#9A3412',
      secondary: '#431407',
      accent: '#0F172A',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'bold-industrial',
      heroVariant: 'minimal-directory',
      headerVariant: 'top-utility-strip',
      sectionOrder: 'offers-first',
      cardVariant: 'editorial-bordered',
      accentStyle: 'balanced-metallic',
      palette: {
        primary: '#9A3412',
        secondary: '#431407',
        accent: '#0F172A',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Quincaillerie Générale de Cosa',
      shortName: 'Quincaillerie Cosa',
      tagline: 'Ciment, fer à béton, plomberie, électricité et outillage pro au juste prix',
      description:
        'Fournisseur de référence sur l’axe Cosa – Bambéto pour les chantiers de particuliers et d’artisans. Stock permanent, poids certifié et livraison par camion benne dans tout Conakry.',
      badgeText: 'Matériaux & Outillage',
      establishedYear: '2010',
    },
    contact: {
      whatsapp: '+224621882277',
      phoneDisplay: '+224 621 88 22 77',
      email: 'ventes@quincaillerie-cosa.gn',
      neighborhood: 'Cosa, Ratoma',
      city: 'Conakry',
      address: 'Rond-point Cosa, Route Le Prince, en face de la station, Ratoma',
      hours: 'Lun – Sam · 07h30 – 18h30',
      googleMapsUrl: 'https://maps.google.com/?q=Cosa+Conakry+Guinea',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      secondaryUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
          caption: 'Approvisionnement direct en gros de matériaux importés et acier calibré',
          tag: 'Dépôt Gros Œuvre',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Chantiers résidentiels approvisionnés en ciment, fer et menuiserie à Ratoma',
          tag: 'Chantiers Livrés',
        },
        {
          url: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
          caption: 'Livraison rapide par véhicules utilitaires vers Cosa, Sonfonia et Lambanyi',
          tag: 'Livraison Chantier',
        },
      ],
    },
    stats: [
      { value: 'Sous 24h', label: 'Livraison camion sur chantier' },
      { value: '30 min', label: 'Chiffrage liste par WhatsApp' },
    ],
    highlights: [
      'Livraison rapide sur chantier sous 24h',
      'Fer à béton haute adhérence & ciment frais',
      'Commandes rapides par liste WhatsApp',
      'Tarifs grossistes pour maîtres d’œuvre',
    ],
    services: [
      {
        title: 'Gros Œuvre : Ciment, Fer à Béton & Tôle',
        description:
          'Ciment 42.5R, fers 6 à 16 mm certifiés, tôles bac alu et treillis soudés disponibles au dépôt.',
        tag: 'Structure',
        priceOrNote: 'Devis sur liste matériel',
        imageUrl: '/src/assets/images/conakry_port_logistics_1796594416976.jpg',
      },
      {
        title: 'Plomberie, Sanitaire & Pompes à Eau',
        description:
          'Tuyauterie PVC/PPR, cuves de stockage, surpresseurs, robinetterie et chauffe-eaux.',
        tag: 'Hydraulique',
        priceOrNote: 'Conseil technique sur place',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
      {
        title: 'Électricité Bâtiment, Solaire & Peinture',
        description:
          'Câbles cuivre conformes, disjoncteurs, luminaires LED, peintures acryliques et étanchéité toiture.',
        tag: 'Second Œuvre',
        priceOrNote: 'Large nuancier disponible',
        imageUrl: '/src/assets/images/conakry_industrial_auto_1796594417711.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Maître Moussa Diallo',
        roleOrContext: 'Chef maçon chantier',
        neighborhood: 'Cosa, Ratoma',
        rating: 5,
        quote:
          'Je prends mon fer et mon ciment ici depuis 6 ans. Jamais de sacs durcis et les barres font bien leur diamètre.',
      },
      {
        name: 'Boubacar Sidibé',
        roleOrContext: 'Particulier en construction',
        neighborhood: 'Sonfonia, Ratoma',
        rating: 5,
        quote:
          'J’ai envoyé la liste de plomberie sur WhatsApp le matin, le devis est arrivé en 30 minutes et le camion a livré l’après-midi même.',
      },
      {
        name: 'Amadou Oury Bah',
        roleOrContext: 'Électricien bâtiment',
        neighborhood: 'Bambéto',
        rating: 5,
        quote:
          'Câbles cuivre conformes et bons disjoncteurs en stock, ce qui évite de faire trois magasins dans Conakry.',
      },
    ],
    faqs: [
      {
        question: 'Comment envoyer la liste de matériaux de mon maçon pour avoir les prix ?',
        answer:
          'Prenez simplement la liste en photo et envoyez-la sur notre WhatsApp avec le quartier du chantier. Nous chiffrons ligne par ligne gratuitement.',
      },
      {
        question: 'Livrez-vous le ciment et le fer directement sur le chantier ?',
        answer:
          'Oui, nos camions livrent partout à Ratoma, Dixinn, Matoto, Matam, Kaloum et jusqu’à Kagbelen sous 24 heures.',
      },
      {
        question: 'Acceptez-vous les règlements à distance pour les chantiers de la diaspora ?',
        answer:
          'Oui, vous pouvez payer par virement ou dépôt et recevoir le bon de livraison signé et photographié sur le chantier.',
      },
    ],
    sectorExtra: {
      mode: 'quote-selector',
      sectionTitle: 'Chiffrez votre liste de matériaux',
      sectionSubtitle:
        'Choisissez la famille de produits et votre commune de livraison pour obtenir nos prix du jour par WhatsApp.',
      ctaLabel: 'Envoyer ma demande de prix',
      quickOptionsLabel: 'Catégorie matériaux',
      quickOptions: ['Ciment & Fer à béton', 'Plomberie & Cuves', 'Électricité & Câbles', 'Peinture & Outillage'],
      secondaryOptionsLabel: 'Livraison souhaitée',
      secondaryOptions: ['Retrait dépôt Cosa', 'Camion Ratoma / Dixinn', 'Livraison Kaloum / Matoto'],
      items: [
        {
          id: 'qui-1',
          title: 'Fer à Béton Haute Adhérence (8, 10, 12, 14 mm)',
          category: 'Gros Œuvre',
          meta: 'Longueur standard 12 m',
          detail: 'Acier calibré et stocké à l’abri, vente à la barre ou à la tonne.',
          priceOrDelay: 'Disponible au dépôt',
        },
        {
          id: 'qui-2',
          title: 'Kit Pompe Surpresseur + Cuve 2000L',
          category: 'Hydraulique',
          meta: 'Marques fiables · Pièces dispos',
          detail: 'Solution complète contre les coupures d’eau, avec raccords PPR adaptés.',
          priceOrDelay: 'Pack complet en stock',
        },
        {
          id: 'qui-3',
          title: 'Outillage Électroportatif Chantier',
          category: 'Équipement Pro',
          meta: 'Perceuses, meuleuses, bétonnières',
          detail: 'Matériel robuste pour maçons, menuisiers et électriciens avec disques et forets.',
          priceOrDelay: 'Garantie magasin',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.quincaillerie,
    showVitflowPreviewBar: true,
  },

  boutique: {
    isLiveClient: false,
    categoryId: 'boutique',
    themeStyle: 'warm-hospitality',
    heroVariant: 'showcase-grid',
    headerVariant: 'floating-pill',
    sectionOrder: 'offers-first',
    cardVariant: 'soft-tinted',
    accentStyle: 'gold-luxury',
    palette: {
      primary: '#4A1D43',
      secondary: '#6B2158',
      accent: '#D49A3A',
      surfaceMode: 'light',
    },
    design: {
      themeStyle: 'warm-hospitality',
      heroVariant: 'showcase-grid',
      headerVariant: 'floating-pill',
      sectionOrder: 'offers-first',
      cardVariant: 'soft-tinted',
      accentStyle: 'gold-luxury',
      palette: {
        primary: '#4A1D43',
        secondary: '#6B2158',
        accent: '#D49A3A',
        surfaceMode: 'light',
      },
    },
    language: 'fr',
    brand: {
      name: 'Maison Kaba — Mode & Parfumerie',
      shortName: 'Maison Kaba',
      tagline: 'Prêt-à-porter élégant, tissus wax & bazin premium et parfums authentiques',
      description:
        'Votre boutique à Taouyah dédiée à l’élégance quotidienne et aux grandes cérémonies : créations en bazin riche, tenues modernes, maroquinerie et parfumerie originale, avec livraison express à Conakry.',
      badgeText: 'Showroom Taouyah',
      establishedYear: '2021',
    },
    contact: {
      whatsapp: '+224628140933',
      phoneDisplay: '+224 628 14 09 33',
      email: 'bonjour@maisonkaba-gn.com',
      neighborhood: 'Taouyah, Corniche Nord',
      city: 'Conakry',
      address: 'Galerie Émeraude, Corniche Nord Taouyah, Ratoma',
      hours: 'Lun – Sam · 10h00 – 20h30 · Dim · 13h00 – 19h00',
      googleMapsUrl: 'https://maps.google.com/?q=Taouyah+Corniche+Nord+Conakry',
      contactEndpoint: '',
    },
    images: {
      heroUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      secondaryUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      gallery: [
        {
          url: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
          caption: 'Showroom lumineux sur la Corniche Nord de Taouyah avec collections renouvelées',
          tag: 'Showroom Taouyah',
        },
        {
          url: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
          caption: 'Tenues de cérémonie élégantes et coffrets cadeaux prêts à offrir',
          tag: 'Cérémonies & Soirées',
        },
        {
          url: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
          caption: 'Galerie Émeraude facilement accessible avec livraison express le jour même',
          tag: 'Galerie Émeraude',
        },
      ],
    },
    stats: [
      { value: 'Jour même', label: 'Livraison express à Conakry' },
      { value: '48h max', label: 'Retouches bazin sur mesure' },
    ],
    highlights: [
      'Livraison le jour même partout à Conakry',
      'Paiement à la livraison ou Orange Money',
      'Retouches couture ajustées sous 48h',
      'Coffrets cadeaux préparés avec soin',
    ],
    services: [
      {
        title: 'Collection Bazin, Wax & Tenues Cérémonie',
        description:
          'Coupes exclusives homme et femme, broderies fines et ensembles prêts à porter pour mariages et fêtes.',
        tag: 'Atelier & Prêt-à-Porter',
        priceOrNote: 'Tailles S à XXL en boutique',
        imageUrl: '/src/assets/images/conakry_office_campus_1796594418239.jpg',
      },
      {
        title: 'Parfums Authentiques & Soins Beauté',
        description:
          'Eaux de parfum sélectionnées, brumes corporelles, huiles capillaires naturelles et coffrets cadeaux.',
        tag: 'Parfumerie',
        priceOrNote: '100% originaux scellés',
        imageUrl: '/src/assets/images/conakry_hotel_dining_1796594418741.jpg',
      },
      {
        title: 'Chaussures, Sacs & Accessoires',
        description:
          'Mocassins, escarpins, sacs structurés et foulards assortis pour compléter chaque tenue.',
        tag: 'Accessoires',
        priceOrNote: 'Arrivages chaque semaine',
        imageUrl: '/src/assets/images/conakry_modern_btp_1796594417070.jpg',
      },
    ],
    testimonials: [
      {
        name: 'Hadja Mariama Kaba',
        roleOrContext: 'Cliente cérémonie',
        neighborhood: 'Taouyah, Ratoma',
        rating: 5,
        quote:
          'Mon ensemble bazin brodé était magnifique pour le baptême. Ajustement aux épaules fait en 24h sans frais supplémentaires.',
      },
      {
        name: 'Saran Conde',
        roleOrContext: 'Cliente parfumerie',
        neighborhood: 'Kipé',
        rating: 5,
        quote:
          'Coffret cadeau commandé sur WhatsApp à 11h et livré joliment emballé à Kaloum avant 15h pour l’anniversaire de ma sœur.',
      },
      {
        name: 'Aboubacar Sidiki Camara',
        roleOrContext: 'Client prêt-à-porter',
        neighborhood: 'Dixinn',
        rating: 5,
        quote:
          'Parfums authentiques scellés et belles chemises coupées près du corps. Service accueillant au showroom.',
      },
    ],
    faqs: [
      {
        question: 'Livrez-vous le jour même à Conakry ?',
        answer:
          'Oui, toute commande confirmée avant 16h sur WhatsApp est livrée le jour même par coursier à Ratoma, Dixinn, Matam, Kaloum et Matoto.',
      },
      {
        question: 'Peut-on payer uniquement à la réception de l’article ?',
        answer:
          'Oui, vous pouvez vérifier votre article à la livraison puis régler en espèces ou par Orange Money.',
      },
      {
        question: 'Les retouches de taille sur les tenues en bazin sont-elles possibles ?',
        answer:
          'Oui, notre atelier sur place ajuste gratuitement la longueur ou le cintrage sous 24h à 48h.',
      },
    ],
    sectorExtra: {
      mode: 'catalog-inquiry',
      sectionTitle: 'Nouveautés & pièces en boutique',
      sectionSubtitle:
        'Choisissez un article qui vous plaît et réservez votre taille ou demandez d’autres photos sur WhatsApp.',
      ctaLabel: 'Commander / Réserver sur WhatsApp',
      quickOptionsLabel: 'Collection',
      quickOptions: ['Toutes', 'Tenues & Bazin', 'Parfums & Coffrets', 'Sacs & Chaussures'],
      items: [
        {
          id: 'bou-1',
          title: 'Ensemble Bazin Riche Brodé Main — Édition Or',
          category: 'Tenues & Bazin',
          meta: '100% coton damassé · Finition soignée',
          detail: 'Disponible en bleu nuit, émeraude et blanc cassé. Ajustement taille offert.',
          priceOrDelay: '650 000 GNF',
        },
        {
          id: 'bou-2',
          title: 'Robe Midi Wax Moderne Coupe Structurée',
          category: 'Tenues & Bazin',
          meta: 'Tailles M, L, XL en stock',
          detail: 'Tissu respirant doublé coton, idéale pour bureau ou réception.',
          priceOrDelay: '320 000 GNF',
        },
        {
          id: 'bou-3',
          title: 'Coffret Cadeau Parfum & Lait Corporel',
          category: 'Parfums & Coffrets',
          meta: 'Emballage ruban inclus',
          detail: 'Notes ambrées et florales longue tenue. Livraison surprise possible à Conakry.',
          priceOrDelay: '480 000 GNF',
        },
        {
          id: 'bou-4',
          title: 'Sac Cabas Cuir Grainé + Pochette Assortie',
          category: 'Sacs & Chaussures',
          meta: 'Coloris Camel, Noir & Bordeaux',
          detail: 'Format spacieux accueillant ordinateur 14 pouces et effets personnels.',
          priceOrDelay: '390 000 GNF',
        },
      ],
    },
    navigation: CATEGORY_NAVIGATION.boutique,
    showVitflowPreviewBar: true,
  },
};

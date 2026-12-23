import { EventItem } from '../models/event.model';

export const EVENT_CATEGORIES: string[] = [
  'Tous',
  'Atelier',
  'Conférence',
  'Sport',
  'Rencontre',
  'Exposition',
];

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2026-11-15',
    place: 'Campus Sciences — Salle B12',
    price: 0,
    imageUrl: 'assets/typescript.svg',
    description:
      'Découverte pratique de TypeScript : typage strict, interfaces, génériques et bonnes pratiques pour structurer vos applications web modernes.',
  },
  {
    id: 2,
    title: 'Conférence IA & Éthique',
    category: 'Conférence',
    date: '2026-11-22',
    place: 'Amphithéâtre Turing',
    price: 12,
    imageUrl: 'assets/conference-ia.svg',
    description:
      'Table ronde avec des chercheurs et ingénieurs autour des enjeux éthiques, de la transparence des modèles et des usages responsables de l’IA.',
  },
  {
    id: 3,
    title: 'Tournoi Inter-Écoles Futsal',
    category: 'Sport',
    date: '2026-11-29',
    place: 'Gymnase Universitaire',
    price: 8,
    imageUrl: 'assets/tournoi-futsal.svg',
    description:
      'Compétition amicale de futsal ouverte à toutes les équipes étudiantes du campus. Inscription par équipe de 5 joueurs, récompenses pour le podium.',
  },
  {
    id: 4,
    title: 'Meetup Design & UX',
    category: 'Rencontre',
    date: '2026-12-04',
    place: 'Espace Coworking Agora',
    price: 0,
    imageUrl: 'assets/meetup-design.svg',
    description:
      'Échanges conviviaux autour du design d’interfaces, de l’accessibilité et du prototypage rapide avec retours d’expérience d’anciens étudiants.',
  },
  {
    id: 5,
    title: 'Atelier Angular 21 & Signals',
    category: 'Atelier',
    date: '2026-12-10',
    place: 'Labo Informatique C204',
    price: 5,
    imageUrl: 'assets/angular-atelier.svg',
    description:
      'Session hands-on pour maîtriser les composants standalone, la gestion d’état réactive avec les Signals et le routage paresseux sous Angular 21.',
  },
  {
    id: 6,
    title: 'Conférence Cybersécurité Web',
    category: 'Conférence',
    date: '2026-12-16',
    place: 'Grand Amphithéâtre',
    price: 15,
    imageUrl: 'assets/conference-cyber.svg',
    description:
      'Panorama des vulnérabilités courantes (XSS, CSRF, injections) et démonstrations en direct de techniques de sécurisation côté front et API.',
  },
  {
    id: 7,
    title: 'Foulée Solidaire du Campus',
    category: 'Sport',
    date: '2026-12-20',
    place: 'Parc du Campus Nord',
    price: 0,
    imageUrl: 'assets/course-campus.svg',
    description:
      'Course à pied de 5 km ouverte à tous les niveaux dans une ambiance festive pour soutenir les initiatives écologiques de l’association.',
  },
];

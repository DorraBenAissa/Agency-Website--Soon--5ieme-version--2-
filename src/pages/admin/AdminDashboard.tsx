import { motion } from 'motion/react';
import { LayoutDashboard, FileText, Briefcase, Image as ImageIcon, Settings, LogOut, Plus, Search, Bell, Trash2, Edit, ExternalLink, X, ChevronRight, Calendar, ArrowLeft, Clock, CheckCircle, Palette, Layout, File, User, Moon, Globe, Lock, Shield, List, Grid3X3, Filter, UserPlus, MapPin, Newspaper, Save, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { SERVER_URL } from '../../utils/supabase/client';

// Types
interface BlogPost {
  id: string;
  title: string;
  author: string;
  excerpt: string;
  content: string;
  slug: string;
  status: 'draft' | 'published';
  createdAt: string;
  seoTitle?: string;
  seoDesc?: string;
  image?: string;
  category?: string;
  readTime?: string;
}

interface Project {
  id: string;
  name: string;
  client: string;
  problem: string;
  solution: string;
  results: string;
  images?: string[];
  status: 'draft' | 'published';
  createdAt: string;
}

interface JobOffer {
  id: string;
  title: string;
  type: string;
  location: string;
  team: string;
  description: string;
  status: 'draft' | 'published';
  createdAt: string;
  image?: string;
}

interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  status: 'draft' | 'published';
  excerpt: string;
  image?: string;
}

// Mock Data
const MOCK_NEWS: NewsItem[] = [
  {
    id: '5',
    title: 'Objectif 2026 : Soon vise le prix de la meilleure agence 360°',
    category: 'Actualité',
    date: '2026-02-01',
    status: 'published',
    excerpt: 'Une reconnaissance de notre excellence et de notre engagement auprès de nos clients.',
    image: 'figma:asset/f57cc6bfb2ffa5af1ec01a22472cbc4cd6e3b397.png'
  }
];

const MOCK_POSTS: BlogPost[] = [
  {
    id: '0',
    title: 'Comment l’intelligence artificielle transforme la communication 360° en 2026',
    author: 'Marie',
    excerpt: 'En 2026, les marques ne se contentent plus de communiquer : elles utilisent l’IA pour analyser, personnaliser et optimiser chaque interaction avec leur audience.',
    content: 'Contenu complet...',
    slug: 'ia-communication-360',
    status: 'published',
    createdAt: new Date('2026-02-10').toISOString(),
    image: 'figma:asset/e65803b31464aa415cb93bb8c02aa46bcd2aff81.png',
    category: 'Stratégie',
    readTime: '8 min'
  },
  {
    id: '1',
    title: 'Construire une identité de marque cohérente et intemporelle : les clés d’un branding réussi',
    author: 'Jeff',
    excerpt: 'Construire une identité de marque intemporelle est aujourd’hui un véritable levier stratégique pour se démarquer et créer un lien durable avec son audience.',
    content: 'Contenu...',
    slug: 'identite-marque-coherente',
    status: 'published',
    createdAt: new Date('2026-02-08').toISOString(),
    image: 'figma:asset/ac3c9d1871a68ab6b8ba552da94a966e25ef06e9.png',
    category: 'Branding',
    readTime: '6 min'
  },
  {
    id: '2',
    title: 'Expériences immersives 360° : l’art de fusionner le print et le digital pour créer des expériences uniques.',
    author: 'Julie',
    excerpt: 'Le digital a longtemps été opposé au print. Pourtant, en 2026, les marques les plus innovantes ne choisissent plus entre les deux : elles les fusionnent.',
    content: 'Contenu...',
    slug: 'experiences-immersives-360',
    status: 'published',
    createdAt: new Date('2026-02-05').toISOString(),
    image: 'figma:asset/9344b8e072884f8de3716a85bd328d278b4cc413.png',
    category: 'Innovation 360°',
    readTime: '10 min'
  },
  {
    id: '3',
    title: 'Acquisition B2B : les stratégies qui fonctionnent pour générer des leads qualifiés en 2026',
    author: 'Morgan',
    excerpt: 'En 2026, une stratégie d’acquisition efficace ne repose plus sur un seul levier, mais sur une approche globale, combinant contenu, performance et expérience utilisateur.',
    content: 'Contenu...',
    slug: 'acquisition-b2b',
    status: 'published',
    createdAt: new Date('2026-02-02').toISOString(),
    image: 'figma:asset/1e16980936ae698ed0394bf98191e025bb0d60cf.png',
    category: 'Acquisition',
    readTime: '7 min'
  },
  {
    id: '4',
    title: 'Comment le motion design 3D transforme la publicité en 2026',
    author: 'Marion',
    excerpt: 'La publicité évolue rapidement, portée par les nouvelles technologies et les attentes des consommateurs. Dans ce contexte, le motion design 3D s’impose comme un levier puissant pour capter l’attention.',
    content: 'Contenu...',
    slug: 'motion-design-3d',
    status: 'published',
    createdAt: new Date('2026-01-30').toISOString(),
    image: 'figma:asset/0d43e60ca1ed4098d6a5fb65d9cf21fee9770a86.png',
    category: '3D & Motion',
    readTime: '15 min'
  }
];

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Refonte Site E-commerce',
    client: 'FashionBrand',
    problem: 'Taux de conversion faible sur mobile',
    solution: 'Design mobile-first et simplification du checkout',
    results: '+45% de conversion mobile',
    status: 'published',
    createdAt: new Date().toISOString(),
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800']
  },
  {
    id: '2',
    name: 'Application Métier Logistique',
    client: 'TransportCorp',
    problem: 'Outils papiers inefficaces',
    solution: 'Digitalisation complète des flux',
    results: 'Gain de 2h/jour par chauffeur',
    status: 'draft',
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
  }
];

const MOCK_JOBS: JobOffer[] = [
  {
    id: '1',
    title: 'Directeur Artistique 360°',
    type: 'CDI',
    location: 'Paris',
    team: 'Design',
    description: 'Prenez la direction créative de nos campagnes globales, du branding à l\'expérience digitale.',
    status: 'published',
    createdAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1542744094-24638ea0b3b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    id: '2',
    title: 'Expert Acquisition de Trafic',
    type: 'CDI',
    location: 'Paris',
    team: 'Acquisition',
    description: 'Pilotez l\'organisation complète de nos campagnes d\'acquisition et le suivi des performances pour nos clients premiums.',
    status: 'published',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    id: '3',
    title: 'Motion Designer 3D',
    type: 'Freelance',
    location: 'Remote',
    team: 'Audiovisuel',
    description: 'Donnez vie aux interfaces et créez des animations 3D immersives pour nos campagnes digitales.',
    status: 'published',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    image: 'figma:asset/7e6aa3d33743515a4ea15a8f13c761029a90edb9.png'
  },
  {
    id: '4',
    title: 'Développeur Fullstack Three.js',
    type: 'CDI',
    location: 'Paris / Remote',
    team: 'Tech',
    description: 'Créez des expériences web immersives en intégrant la 3D temps réel aux interfaces modernes.',
    status: 'draft',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  }
];

import { articles } from '../../data/articles';
import { caseStudies } from '../../data/caseStudies';

// Navigation Items
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'pages', label: 'Pages & Contenus', icon: Layout },
  { id: 'navigation', label: 'Menu & Navigation', icon: Menu },
  { id: 'projects', label: 'Portfolio', icon: Briefcase },
  { id: 'faq', label: 'FAQ', icon: FileText },
  { id: 'lexique', label: 'Glossaire', icon: List },
  { id: 'news', label: 'Actualités', icon: Newspaper },
  { id: 'blog', label: 'Magazine', icon: FileText },
  { id: 'jobs', label: 'Emplois', icon: UserPlus },
  { id: 'media', label: 'Médias', icon: ImageIcon },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [jobs, setJobs] = useState<JobOffer[]>([]);
  const [siteContent, setSiteContent] = useState<any>({});
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, blogRes, casesRes, jobsRes, contentRes, settingsRes] = await Promise.all([
          fetch(`${SERVER_URL}/news`),
          fetch(`${SERVER_URL}/blog`),
          fetch(`${SERVER_URL}/cases`),
          fetch(`${SERVER_URL}/jobs`),
          fetch(`${SERVER_URL}/content`),
          fetch(`${SERVER_URL}/settings`)
        ]);

        let fetchedNews = newsRes.ok ? await newsRes.json() : [];
        let fetchedPosts = blogRes.ok ? await blogRes.json() : [];
        let fetchedCases = casesRes.ok ? await casesRes.json() : [];
        let fetchedJobs = jobsRes.ok ? await jobsRes.json() : [];
        
        fetchedNews = Array.isArray(fetchedNews) ? fetchedNews : [];
        fetchedPosts = Array.isArray(fetchedPosts) ? fetchedPosts : [];
        fetchedCases = Array.isArray(fetchedCases) ? fetchedCases : [];
        fetchedJobs = Array.isArray(fetchedJobs) ? fetchedJobs : [];
        
        // Auto-seed cases if database is empty
        if (fetchedCases.length === 0) {
            toast.info("Initialisation des cas clients...");
            const seedCases = caseStudies.map(cs => ({
                id: cs.id.toString(),
                title: cs.title,
                client: cs.client,
                category: cs.category,
                image: cs.image,
                excerpt: cs.excerpt,
                date: cs.date || new Date().toISOString(),
                status: 'published'
            }));

            await Promise.all(seedCases.map(p => fetch(`${SERVER_URL}/cases`, { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify(p) })));
            
            const newC = await fetch(`${SERVER_URL}/cases`).then(r => r.json());
            setProjects(Array.isArray(newC) ? newC : []);
        } else {
            setProjects(fetchedCases);
        }

        // Auto-seed blog posts and news if database is empty or has old mock data
        const hasOldMock = fetchedPosts.some((p: any) => p.title === 'Les tendances UX/UI de 2024');
        const hasOldImage = fetchedPosts.some((p: any) => p.image === 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800' || p.image === 'figma:asset/9483fa7b19602407d4767488edb23a837c859502.png');
        const hasOldArticle = fetchedPosts.some((p: any) => p.title === 'L\'avenir de la communication à 360° en 2026' && p.excerpt === 'Comment aligner direction artistique, web, acquisition et 3D pour créer des expériences de marque inoubliables.');
        const hasOldArticle2 = fetchedPosts.some((p: any) => p.title === 'Construire une identité de marque cohérente et intemporelle' && p.excerpt === 'Les clés pour construire un système graphique scalable, du logotype jusqu\'à la déclinaison web.');
        const hasOldArticle3 = fetchedPosts.some((p: any) => p.title === 'Expériences immersives 360° : L\'art de fusionner espaces physiques et digitaux');
        const hasOldArticle4 = fetchedPosts.some((p: any) => p.title === 'Acquisition B2B : Les stratégies qui fonctionnent');
        const hasOldArticle5 = fetchedPosts.some((p: any) => p.title === 'Comment le Motion Design 3D transforme la publicité');
        const hasOldArticle6 = fetchedPosts.some((p: any) => p.title === 'L\'avenir de la communication à 360° en 2026');
        const hasOldArticle7 = fetchedPosts.some((p: any) => p.title === 'Comment l’intelligence artificielle transforme la communication 360° en 2026' && p.content && !p.content.includes('L’intelligence artificielle révolutionne tous les secteurs'));
        const hasMissingPhotosInArt1 = fetchedPosts.some((p: any) => p.title === 'Comment l’intelligence artificielle transforme la communication 360° en 2026' && p.content && !p.content.includes('unsplash.com'));
        const hasOldImage2 = fetchedPosts.some((p: any) => p.title === 'Acquisition B2B : les stratégies qui fonctionnent pour générer des leads qualifiés en 2026' && p.image === 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800');
        const hasOldImage2b = fetchedPosts.some((p: any) => p.title === 'Acquisition B2B : les stratégies qui fonctionnent pour générer des leads qualifiés en 2026' && p.image === 'figma:asset/4fde4ad335e66b29fd8cd3d7532fbc9f48b55074.png');
        const hasOldImage3 = fetchedPosts.some((p: any) => p.title === 'Comment l’intelligence artificielle transforme la communication 360° en 2026' && p.image === 'https://images.unsplash.com/photo-1551269901-5c5e14c25df7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200');
        const hasOldImage4 = fetchedPosts.some((p: any) => p.title === 'Construire une identité de marque cohérente et intemporelle : les clés d’un branding réussi' && p.image === 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800');
        const hasOldImage5 = fetchedPosts.some((p: any) => p.title === 'Construire une identité de marque cohérente et intemporelle : les clés d’un branding réussi' && p.image === 'https://soon-agency.com/wp-content/uploads/2024/06/people-brainstorming-work-meeting-scaled.jpg');
        const hasOldImage6 = fetchedPosts.some((p: any) => p.title === 'Expériences immersives 360° : l’art de fusionner le print et le digital pour créer des expériences uniques.' && p.image === 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800');
        const hasOldImage7 = fetchedPosts.some((p: any) => p.title === 'Expériences immersives 360° : l’art de fusionner le print et le digital pour créer des expériences uniques.' && p.image === 'figma:asset/c8216ad3dbe2fc673c226f7837a7635ee76d51ea.png');
        const hasOldImage8 = fetchedPosts.some((p: any) => p.title === 'Expériences immersives 360° : l’art de fusionner le print et le digital pour créer des expériences uniques.' && p.image === 'https://images.unsplash.com/photo-1762784574847-16c5100cd1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBicmFpbnN0b3JtJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc3Mzc2NzAzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral');
        const hasOldImage9 = fetchedPosts.some((p: any) => p.title === 'Expériences immersives 360° : l’art de fusionner le print et le digital pour créer des expériences uniques.' && p.image === 'figma:asset/9344b8e072884f8de3716a85bd328d278b4cc413.png');
        const hasOldImage10 = fetchedPosts.some((p: any) => p.title === 'Comment le motion design 3D transforme la publicité en 2026' && p.image === 'figma:asset/7e6aa3d33743515a4ea15a8f13c761029a90edb9.png');
        const hasNewImage10 = fetchedPosts.some((p: any) => p.title === 'Comment le motion design 3D transforme la publicité en 2026' && p.image === 'figma:asset/0d43e60ca1ed4098d6a5fb65d9cf21fee9770a86.png');
        const hasOldImage11 = fetchedPosts.some((p: any) => p.title === 'Comment l’intelligence artificielle transforme la communication 360° en 2026' && p.image === 'figma:asset/20e5e4aa048f238c4a0700fd77ab210393a9fea3.png');
        const hasNewImage11 = fetchedPosts.some((p: any) => p.title === 'Comment l’intelligence artificielle transforme la communication 360° en 2026' && p.image === 'figma:asset/e65803b31464aa415cb93bb8c02aa46bcd2aff81.png');
        const hasOldNewsImage = fetchedNews.some((n: any) => n.title === 'Objectif 2026 : Soon vise le prix de la meilleure agence 360°' && n.image === 'https://soon-agency.com/wp-content/uploads/2026/03/0S6A5645-scaled.jpg');
        const hasNewNewsImage = fetchedNews.some((n: any) => n.title === 'Objectif 2026 : Soon vise le prix de la meilleure agence 360°' && n.image === 'figma:asset/f57cc6bfb2ffa5af1ec01a22472cbc4cd6e3b397.png');
        const hasSophieMartin = fetchedPosts.some((p: any) => p.author === 'Sophie Martin');
        const hasMarcDupont = fetchedPosts.some((p: any) => p.author === 'Marc Dupont');
        const hasJulieBernard = fetchedPosts.some((p: any) => p.author === 'Julie Bernard');
        const hasThomasLeroux = fetchedPosts.some((p: any) => p.author === 'Thomas Leroux');
        const hasPaulMoreau = fetchedPosts.some((p: any) => p.author === 'Paul Moreau');
        const hasDirectionSoon = fetchedPosts.some((p: any) => p.author === 'Direction Soon') || fetchedNews.some((n: any) => n.author === 'Direction Soon');
        
        const needsReset = hasOldMock || hasOldImage || hasOldArticle || hasOldArticle2 || hasOldArticle3 || hasOldArticle4 || hasOldArticle5 || hasOldArticle6 || hasOldArticle7 || hasMissingPhotosInArt1 || hasOldImage2 || hasOldImage2b || hasOldImage3 || hasOldImage4 || hasOldImage5 || hasOldImage6 || hasOldImage7 || hasOldImage8 || !hasOldImage9 || hasOldImage10 || !hasNewImage10 || hasOldImage11 || !hasNewImage11 || hasOldNewsImage || !hasNewNewsImage || hasSophieMartin || hasMarcDupont || hasJulieBernard || hasThomasLeroux || hasPaulMoreau || hasDirectionSoon;

        if (fetchedPosts.length === 0 || fetchedNews.length === 0 || needsReset) {
            
            if (needsReset) {
                // Delete old mock data
                await Promise.all(fetchedPosts.map((p: any) => fetch(`${SERVER_URL}/blog/${p.id}`, { method: 'DELETE' })));
                await Promise.all(fetchedNews.map((n: any) => fetch(`${SERVER_URL}/news/${n.id}`, { method: 'DELETE' })));
            }

            const seedPosts = articles.filter(a => a.category !== 'Actualité').map(art => {
                let createdAt = new Date().toISOString();
                if (art.date) {
                    try {
                        const str = art.date.toLowerCase();
                        const months: Record<string, number> = {'janvier': 0, 'février': 1, 'mars': 2, 'avril': 3, 'mai': 4, 'juin': 5, 'juillet': 6, 'août': 7, 'septembre': 8, 'octobre': 9, 'novembre': 10, 'décembre': 11};
                        const parts = str.split(' ');
                        if (parts.length >= 3 && months[parts[1]] !== undefined) {
                            createdAt = new Date(parseInt(parts[2]), months[parts[1]], parseInt(parts[0])).toISOString();
                        } else {
                            const parsed = Date.parse(str);
                            if (!isNaN(parsed)) createdAt = new Date(parsed).toISOString();
                        }
                    } catch (e) {
                        // ignore
                    }
                }
                
                return {
                    id: Math.random().toString(36).substr(2, 9),
                    title: art.title,
                    author: art.author || 'Équipe Soon',
                    excerpt: art.excerpt || art.title,
                    content: art.content || art.title,
                    slug: art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    status: 'published',
                    createdAt,
                    image: art.image,
                    category: art.category,
                    readTime: art.readTime
                };
            });

            const seedNews = articles.filter(a => a.category === 'Actualité').map(art => ({
                id: Math.random().toString(36).substr(2, 9),
                title: art.title,
                category: art.category || 'Actualité',
                date: art.date || new Date().toISOString().split('T')[0],
                status: 'published',
                excerpt: art.excerpt || '',
                image: art.image
            }));

            if (needsReset || fetchedPosts.length === 0) {
                await Promise.all(seedPosts.map(p => fetch(`${SERVER_URL}/blog`, { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify(p) })));
                const newB = await fetch(`${SERVER_URL}/blog`).then(r => r.json());
                setPosts(Array.isArray(newB) ? newB : []);
            } else {
                setPosts(fetchedPosts);
            }

            if (needsReset || fetchedNews.length === 0) {
                await Promise.all(seedNews.map(n => fetch(`${SERVER_URL}/news`, { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify(n) })));
                const newN = await fetch(`${SERVER_URL}/news`).then(r => r.json());
                setNews(Array.isArray(newN) ? newN : []);
            } else {
                setNews(fetchedNews);
            }
        } else {
            setPosts(fetchedPosts);
            setNews(fetchedNews);
        }

        const hasOldJobsMock = fetchedJobs.some((j: any) => j.title === 'Directeur Artistique Digital' || j.title === 'Social Media Manager');

        if (fetchedJobs.length === 0 || hasOldJobsMock) {
            if (hasOldJobsMock) {
                await Promise.all(fetchedJobs.map((j: any) => fetch(`${SERVER_URL}/jobs/${j.id}`, { method: 'DELETE' })));
            }
            await Promise.all(MOCK_JOBS.map(j => fetch(`${SERVER_URL}/jobs`, { method: 'POST', headers: { 'Content-Type': 'application/json'}, body: JSON.stringify(j) })));
            const newJ = await fetch(`${SERVER_URL}/jobs`).then(r => r.json());
            setJobs(Array.isArray(newJ) ? newJ : []);
        } else {
            setJobs(fetchedJobs);
        }

        if (contentRes.ok) setSiteContent(await contentRes.json());
        if (settingsRes.ok) setSettings(await settingsRes.json());
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Erreur lors du chargement des données.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handlers
  const handleSaveNews = async (newsItem: NewsItem) => {
    try {
        const method = news.find(n => n.id === newsItem.id) ? 'PUT' : 'POST';
        const url = method === 'PUT' ? `${SERVER_URL}/news/${newsItem.id}` : `${SERVER_URL}/news`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newsItem)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        const savedItem = await res.json();

        if (method === 'PUT') {
            setNews((Array.isArray(news) ? news : []).map(n => n.id === savedItem.id ? savedItem : n));
            toast.success("Actualité mise à jour !");
        } else {
            setNews([savedItem, ...(Array.isArray(news) ? news : [])]);
            toast.success("Nouvelle actualité créée !");
        }
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDeleteNews = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/news/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        setNews((Array.isArray(news) ? news : []).filter(n => n.id !== id));
        toast.success("Actualité supprimée.");
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  const handleSavePost = async (post: BlogPost) => {
    try {
        const method = posts.find(p => p.id === post.id) ? 'PUT' : 'POST';
        const url = method === 'PUT' ? `${SERVER_URL}/blog/${post.id}` : `${SERVER_URL}/blog`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(post)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        const savedPost = await res.json();

        if (method === 'PUT') {
            setPosts((Array.isArray(posts) ? posts : []).map(p => p.id === savedPost.id ? savedPost : p));
            toast.success("Article mis à jour avec succès !");
        } else {
            setPosts([savedPost, ...(Array.isArray(posts) ? posts : [])]);
            toast.success("Nouvel article créé avec succès !");
        }
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde de l'article.");
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/blog/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        setPosts((Array.isArray(posts) ? posts : []).filter(p => p.id !== id));
        toast.success("Article supprimé.");
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  const handleSaveProject = async (project: Project) => {
    try {
        const method = projects.find(p => p.id === project.id) ? 'PUT' : 'POST';
        const url = method === 'PUT' ? `${SERVER_URL}/projects/${project.id}` : `${SERVER_URL}/projects`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(project)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        const savedProject = await res.json();

        if (method === 'PUT') {
            setProjects((Array.isArray(projects) ? projects : []).map(p => p.id === savedProject.id ? savedProject : p));
            toast.success("Projet mis à jour avec succès !");
        } else {
            setProjects([savedProject, ...(Array.isArray(projects) ? projects : [])]);
            toast.success("Nouveau projet ajouté !");
        }
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde du projet.");
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/projects/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        setProjects((Array.isArray(projects) ? projects : []).filter(p => p.id !== id));
        toast.success("Projet supprimé.");
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  const handleSaveJob = async (job: JobOffer) => {
    try {
        const method = jobs.find(j => j.id === job.id) ? 'PUT' : 'POST';
        const url = method === 'PUT' ? `${SERVER_URL}/jobs/${job.id}` : `${SERVER_URL}/jobs`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(job)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        const savedJob = await res.json();

        if (method === 'PUT') {
            setJobs((Array.isArray(jobs) ? jobs : []).map(j => j.id === savedJob.id ? savedJob : j));
            toast.success("Offre d'emploi mise à jour !");
        } else {
            setJobs([savedJob, ...(Array.isArray(jobs) ? jobs : [])]);
            toast.success("Nouvelle offre d'emploi ajoutée !");
        }
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDeleteJob = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/jobs/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        setJobs((Array.isArray(jobs) ? jobs : []).filter(j => j.id !== id));
        toast.success("Offre d'emploi supprimée.");
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  const handleSaveContent = async (newContent: any) => {
    try {
        const updatedContent = { ...siteContent, ...newContent };
        const res = await fetch(`${SERVER_URL}/content`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedContent)
        });
        
        if (!res.ok) throw new Error('Failed to save content');
        const savedContent = await res.json();
        setSiteContent(savedContent);
        toast.success("Contenu mis à jour avec succès !");
    } catch (err) {
        toast.error("Erreur lors de la mise à jour du contenu.");
    }
  };

  const handleSaveSettings = async (newSettings: any) => {
    try {
        const updatedSettings = { ...settings, ...newSettings };
        const res = await fetch(`${SERVER_URL}/settings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedSettings)
        });
        
        if (!res.ok) throw new Error('Failed to save settings');
        const savedSettings = await res.json();
        setSettings(savedSettings);
        toast.success("Paramètres mis à jour !");
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde des paramètres.");
    }
  };

  const handleLogout = () => {
    window.location.href = '/';
    toast('À bientôt !', { description: 'Déconnexion réussie.' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 fixed inset-y-0 left-0 z-10 hidden md:flex flex-col">
        {/* Logo Area */}
        <div className="h-20 flex items-center px-6 border-b border-gray-100">
          <span className="text-xl font-bold text-gray-900">SOON<span className="text-[#e26f57]">.Admin</span></span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 flex flex-col">
          {NAV_ITEMS.filter(item => item.id !== 'settings').map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#e26f57]/10 text-[#e26f57]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
          
          <div className="flex-1"></div>

          {NAV_ITEMS.filter(item => item.id === 'settings').map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#e26f57]/10 text-[#e26f57]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        {/* Header (Top Bar) */}
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {NAV_ITEMS.find(i => i.id === activeTab)?.label}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
             <button 
                onClick={() => window.location.href = '/'}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#e26f57] border border-[#e26f57] hover:bg-[#e26f57] hover:text-white transition-colors"
             >
                <ArrowLeft size={14} /> Retour vers le site
             </button>
             
             <div className="h-6 w-px bg-gray-200 mx-2"></div>

             <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-gray-900">Dorra Ben Aissa</p>
                    <p className="text-xs text-gray-500">Content Manager</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600 border-2 border-white shadow-sm">
                    DO
                </div>
             </div>

             <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Déconnexion"
             >
                <LogOut size={20} />
             </button>
          </div>
        </header>

         {/* Content based on Active Tab */}
         {loading ? (
             <div className="flex items-center justify-center h-64">
                 <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#e26f57]"></div>
             </div>
         ) : (
             <motion.div
                 key={activeTab}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.2 }}
             >
                 {activeTab === 'dashboard' && (
                     <DashboardHome 
                         setActiveTab={setActiveTab} 
                         posts={posts} 
                         projects={projects}
                         newsList={news}
                     />
                 )}
                 {activeTab === 'news' && (
                     <NewsModule 
                         newsList={news} 
                         onSave={handleSaveNews} 
                         onDelete={handleDeleteNews} 
                     />
                 )}
                 {activeTab === 'blog' && (
                     <BlogModule 
                         posts={posts} 
                         onSave={handleSavePost} 
                         onDelete={handleDeletePost} 
                     />
                 )}
                 {activeTab === 'projects' && (
                     <CasesModule />
                 )}
                 {activeTab === 'jobs' && (
                     <JobsModule 
                         jobs={jobs} 
                         onSave={handleSaveJob} 
                         onDelete={handleDeleteJob} 
                     />
                 )}
                 {activeTab === 'media' && (
                     <MediaModule />
                 )}
                 {activeTab === 'navigation' && (
                     <NavigationModule />
                 )}
                 {activeTab === 'pages' && (
                     <PagesModule 
                         content={siteContent}
                         onSave={handleSaveContent}
                     />
                 )}
                 {activeTab === 'faq' && (
                     <FaqModule />
                 )}
                 {activeTab === 'lexique' && (
                     <LexiqueModule />
                 )}
                 {activeTab === 'settings' && (
                     <SettingsModule 
                         settings={settings}
                         onSave={handleSaveSettings}
                     />
                 )}
             </motion.div>
         )}
       </main>
     </div>
   );
 }

// --- MODULES ---

function ProfileModule() {
    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
            {/* Header Profil */}
            <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-bold text-gray-500 border-4 border-white shadow-sm">
                        DO
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Dorra Ben Aissa</h2>
                        <div className="flex items-center gap-3 mt-1 text-sm">
                            <span className="font-medium text-[#e26f57]">Content Manager</span>
                            <span className="text-gray-300">•</span>
                            <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded text-xs font-medium">Agence de communication 360°</span>
                        </div>
                    </div>
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <Edit size={16} /> Modifier
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Info */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-100 font-semibold text-gray-900 flex items-center gap-2">
                        <User size={18} className="text-[#e26f57]" /> Informations personnelles
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Nom & Prénom</p>
                                <p className="text-sm font-medium text-gray-900 mt-1">Dorra Ben Aissa</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Email</p>
                                <p className="text-sm font-medium text-gray-900 mt-1">dorra@soon.pub</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Équipe</p>
                                <p className="text-sm font-medium text-gray-900 mt-1">Contenu & Branding</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Dernière connexion</p>
                                <p className="text-sm font-medium text-green-600 mt-1 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Aujourd’hui – 09:12
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                     <div className="p-4 border-b border-gray-100 font-semibold text-gray-900 flex items-center gap-2">
                        <Settings size={18} className="text-gray-400" /> Préférences
                    </div>
                    <div className="p-6 space-y-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded-lg text-gray-500"><Bell size={18} /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Notifications</p>
                                    <p className="text-xs text-gray-500">Publications & modifs</p>
                                </div>
                            </div>
                            <div className="relative inline-block w-10 h-6 align-middle select-none">
                                <input type="checkbox" checked readOnly className="absolute block w-5 h-5 rounded-full bg-white border-4 border-[#e26f57] appearance-none cursor-pointer right-0 top-0.5" />
                                <span className="block overflow-hidden h-6 rounded-full bg-[#e26f57]/20 cursor-pointer"></span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between opacity-60">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded-lg text-gray-500"><Moon size={18} /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Thème</p>
                                    <p className="text-xs text-gray-500">Clair (Sombre désactivé)</p>
                                </div>
                            </div>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">Bientôt</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded-lg text-gray-500"><Globe size={18} /></div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Langue</p>
                                    <p className="text-xs text-gray-500">Français (par défaut)</p>
                                </div>
                            </div>
                             <ChevronRight size={16} className="text-gray-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Security */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                        <Shield size={20} />
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-900">Sécurité & Session</h3>
                        <p className="text-xs text-gray-500">Gérez vos accès et votre mot de passe</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
                        <Lock size={16} /> Changer mot de passe
                    </button>
                    <button onClick={() => window.location.href = '/'} className="px-4 py-2 text-sm text-red-600 border border-red-100 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2">
                        <LogOut size={16} /> Déconnexion
                    </button>
                </div>
            </div>
        </div>
    );
}

function AgendaModule() {
    const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

    // Mock Events
    const events = [
        { id: 1, day: 14, title: 'Article SEO local', type: 'article', status: 'draft' },
        { id: 2, day: 18, title: 'Projet Soon Branding', type: 'project', status: 'published' },
        { id: 3, day: 20, title: 'Réunion éditoriale', type: 'event', status: 'planned' },
        { id: 4, day: 25, title: 'Video Promo', type: 'media', status: 'planned' }
    ];

    const getEventColor = (type: string) => {
        switch(type) {
            case 'article': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'project': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'event': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">📅 Agenda éditorial & projets</h2>
                    <p className="text-gray-500 text-sm mt-1">Vue globale des publications, projets et temps forts de l’agence.</p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
                        <button 
                            onClick={() => setViewMode('calendar')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'calendar' ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <Grid3X3 size={18} />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <List size={18} />
                        </button>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium transition-colors">
                        <Plus size={18} /> Ajouter un élément
                    </button>
                </div>
            </div>

            {/* Filters Row */}
            <div className="flex gap-4 pb-2 border-b border-gray-100 overflow-x-auto">
                 <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors">
                    <Filter size={12} /> Tous
                 </button>
                 <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-medium hover:border-[#e26f57] hover:text-[#e26f57] transition-colors">
                    <span className="w-2 h-2 rounded-full bg-orange-400"></span> Articles
                 </button>
                 <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-medium hover:border-blue-500 hover:text-blue-500 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-blue-400"></span> Projets
                 </button>
                 <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-medium hover:border-green-500 hover:text-green-500 transition-colors">
                    <span className="w-2 h-2 rounded-full bg-green-400"></span> Événements
                 </button>
            </div>

            {viewMode === 'calendar' ? (
                // Calendar View (February 2026 mockup)
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
                        {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
                            <div key={day} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase">
                                {day}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7 auto-rows-fr bg-gray-100 gap-px">
                        {/* Empty cells for Jan days (Feb 1 2026 starts on Sunday) */}
                        {Array.from({ length: 6 }).map((_, i) => (
                             <div key={`empty-${i}`} className="min-h-[120px] bg-gray-50/50 p-2"></div>
                        ))}
                        
                        {/* Days of Feb */}
                        {Array.from({ length: 28 }).map((_, i) => {
                            const dayNum = i + 1;
                            const dayEvents = events.filter(e => e.day === dayNum);
                            return (
                                <div key={dayNum} className="min-h-[120px] bg-white p-2 hover:bg-gray-50 transition-colors relative group">
                                    <span className={`text-sm font-medium ${dayNum === 10 ? 'text-[#e26f57] bg-[#e26f57]/10 w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-700'}`}>
                                        {dayNum}
                                    </span>
                                    {dayNum === 10 && <span className="absolute top-2 right-2 text-[10px] text-[#e26f57] font-medium">Aujourd'hui</span>}
                                    
                                    <div className="mt-2 space-y-1.5">
                                        {dayEvents.map(ev => (
                                            <div key={ev.id} className={`text-[10px] px-2 py-1 rounded border truncate font-medium cursor-pointer hover:opacity-80 ${getEventColor(ev.type)}`}>
                                                {ev.title}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Add Button on Hover */}
                                    <button className="absolute bottom-2 right-2 p-1 text-gray-300 hover:text-[#e26f57] opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Plus size={14} />
                                    </button>
                                </div>
                            );
                        })}
                        
                         {/* Empty cells for March */}
                         {Array.from({ length: 8 }).map((_, i) => (
                             <div key={`next-${i}`} className="min-h-[120px] bg-gray-50/50 p-2"></div>
                        ))}
                    </div>
                </div>
            ) : (
                // List View
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium">Type</th>
                                <th className="px-6 py-3 font-medium">Titre</th>
                                <th className="px-6 py-3 font-medium">Statut</th>
                                <th className="px-6 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {events.map(ev => (
                                <tr key={ev.id} className="hover:bg-gray-50/50 group">
                                    <td className="px-6 py-4 font-medium text-gray-900">{ev.day}/02/2026</td>
                                    <td className="px-6 py-4 capitalize">
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getEventColor(ev.type)}`}>
                                            {ev.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">{ev.title}</td>
                                    <td className="px-6 py-4 text-gray-500 capitalize">{ev.status}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-[#e26f57] opacity-0 group-hover:opacity-100 transition-opacity hover:underline text-xs font-medium">
                                            Voir détail
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

function DashboardHome({ setActiveTab, posts, projects, newsList }: { setActiveTab: (tab: string) => void, posts: BlogPost[], projects: Project[], newsList: NewsItem[] }) {
  const safePosts = Array.isArray(posts) ? posts : [];
  const safeProjects = Array.isArray(projects) ? projects : [];
  const safeNewsList = Array.isArray(newsList) ? newsList : [];

  const publishedPosts = safePosts.filter(p => p.status === 'published').length;
  const draftPosts = safePosts.filter(p => p.status === 'draft').length;
  const publishedProjects = safeProjects.filter(p => p.status === 'published').length;
  const draftProjects = safeProjects.filter(p => p.status === 'draft').length;
  const publishedNews = safeNewsList.filter(n => n.status === 'published').length;
  const draftNews = safeNewsList.filter(n => n.status === 'draft').length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#e26f57] rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Bonjour Dorra 👋</h2>
            <div className="flex items-center gap-3 text-gray-300 mb-6">
                <span className="px-2 py-1 bg-white/10 rounded text-xs font-medium border border-white/20">Content Manager</span>
                <span className="text-sm">SOON Agence 360°</span>
            </div>
            <p className="text-gray-400 max-w-2xl">
                Voici un aperçu de l’activité éditoriale et des projets récents. 
                Vous avez <span className="text-white font-medium">{draftPosts} brouillons</span> en attente de validation.
            </p>
        </div>
      </div>

      {/* KPIs Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <FileText size={20} />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+2 cette semaine</span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Articles de blog</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{publishedPosts}</span>
              <span className="text-xs text-gray-400">publiés</span>
            </div>
             <div className="mt-2 text-xs text-orange-600 font-medium">
                {draftPosts} brouillons en cours
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-teal-50 text-teal-600 rounded-lg">
                    <Newspaper size={20} />
                </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">Actualités</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{publishedNews}</span>
              <span className="text-xs text-gray-400">en ligne</span>
            </div>
             <div className="mt-2 text-xs text-orange-600 font-medium">
                {draftNews} en préparation
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <Briefcase size={20} />
                </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">Projets Agence</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{publishedProjects}</span>
              <span className="text-xs text-gray-400">en ligne</span>
            </div>
             <div className="mt-2 text-xs text-orange-600 font-medium">
                {draftProjects} en cours de rédaction
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                    <ImageIcon size={20} />
                </div>
                 <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-full">48 total</span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Médiathèque</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">5</span>
              <span className="text-xs text-gray-400">ajoutés récemment</span>
            </div>
             <div className="mt-2 text-xs text-gray-400">
                Images, Vidéos, SVG
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-orange-50 text-[#e26f57] rounded-lg">
                    <Calendar size={20} />
                </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">Planning Éditorial</p>
            <div className="mt-1">
              <span className="text-lg font-bold text-gray-900">Vendredi</span>
            </div>
             <div className="mt-2 text-xs text-gray-500">
                Prochaine publication
            </div>
          </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
             <button 
                onClick={() => setActiveTab('blog')}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-[#e26f57] hover:bg-[#e26f57]/5 transition-all bg-gray-50"
             >
                <div className="w-10 h-10 rounded-full bg-[#e26f57] text-white flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
                    <Plus size={20} />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Nouvel Article</span>
             </button>

             <button 
                onClick={() => setActiveTab('news')}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-[#e26f57] hover:bg-[#e26f57]/5 transition-all bg-gray-50"
             >
                <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-lg shadow-teal-200 group-hover:scale-110 transition-transform">
                    <Newspaper size={20} />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Nouvelle Actu</span>
             </button>

             <button 
                onClick={() => setActiveTab('projects')}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-[#e26f57] hover:bg-[#e26f57]/5 transition-all bg-gray-50"
             >
                <div className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Briefcase size={20} />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Ajouter Projet</span>
             </button>

             <button 
                onClick={() => setActiveTab('media')}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-[#e26f57] hover:bg-[#e26f57]/5 transition-all bg-gray-50"
             >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <ImageIcon size={20} />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Importer Média</span>
             </button>

             <button 
                onClick={() => setActiveTab('blog')}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-100 hover:border-[#e26f57] hover:bg-[#e26f57]/5 transition-all bg-gray-50"
             >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Edit size={20} />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Voir Brouillons</span>
             </button>
        </div>
      </div>

      {/* Split View: Activity & Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity Timeline */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Clock size={20} className="text-[#e26f57]" /> Activité récente
            </h3>
            <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-100">
                
                <div className="relative pl-12">
                    <div className="absolute left-0 top-1 w-10 h-10 bg-blue-50 text-blue-600 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10">
                        <Edit size={16} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">Article "Les tendances UX/UI" modifié</p>
                        <p className="text-xs text-gray-500 mt-1">Il y a 2 heures par <span className="font-medium text-gray-700">Dorra</span></p>
                    </div>
                </div>

                <div className="relative pl-12">
                     <div className="absolute left-0 top-1 w-10 h-10 bg-green-50 text-green-600 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10">
                        <CheckCircle size={16} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">Projet "Soon Branding" publié</p>
                        <p className="text-xs text-gray-500 mt-1">Hier à 14:30 par <span className="font-medium text-gray-700">Thomas</span></p>
                    </div>
                </div>

                <div className="relative pl-12">
                     <div className="absolute left-0 top-1 w-10 h-10 bg-pink-50 text-pink-600 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10">
                        <ImageIcon size={16} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">Média "hero-home.jpg" ajouté</p>
                        <p className="text-xs text-gray-500 mt-1">Hier à 10:15</p>
                    </div>
                </div>

                <div className="relative pl-12">
                     <div className="absolute left-0 top-1 w-10 h-10 bg-gray-100 text-gray-500 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10">
                        <FileText size={16} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">Brouillon "SEO Local" enregistré</p>
                        <p className="text-xs text-gray-500 mt-1">Lundi à 09:00</p>
                    </div>
                </div>

            </div>
        </div>

        {/* Internal Resources */}
        <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Ressources internes</h3>
             <ul className="space-y-3">
                 <li>
                     <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-[#e26f57] hover:shadow-md transition-all group">
                         <div className="w-8 h-8 rounded-lg bg-[#e26f57]/10 text-[#e26f57] flex items-center justify-center">
                             <Palette size={16} />
                         </div>
                         <span className="text-sm font-medium text-gray-700 group-hover:text-[#e26f57]">Charte Graphique</span>
                     </a>
                 </li>
                 <li>
                     <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-[#e26f57] hover:shadow-md transition-all group">
                         <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                             <Layout size={16} />
                         </div>
                         <span className="text-sm font-medium text-gray-700 group-hover:text-[#e26f57]">Zoning & Maquettes</span>
                     </a>
                 </li>
                 <li>
                     <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-[#e26f57] hover:shadow-md transition-all group">
                         <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                             <File size={16} />
                         </div>
                         <span className="text-sm font-medium text-gray-700 group-hover:text-[#e26f57]">Templates Cas Client</span>
                     </a>
                 </li>
                 <li>
                     <a href="#" className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-[#e26f57] hover:shadow-md transition-all group">
                         <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                             <CheckCircle size={16} />
                         </div>
                         <span className="text-sm font-medium text-gray-700 group-hover:text-[#e26f57]">Guidelines Éditoriales</span>
                     </a>
                 </li>
             </ul>
        </div>

      </div>

    </div>
  );
}

function MediaModule() {
    const mediaItems = [
        { name: 'campagne-ete.jpg', type: 'IMG', date: '10/02/2026' },
        { name: 'logo-vectoriel.svg', type: 'SVG', date: '09/02/2026' },
        { name: 'presentation-client.pdf', type: 'PDF', date: '08/02/2026' },
        { name: 'banniere-linkedin.png', type: 'IMG', date: '08/02/2026' },
        { name: 'video-promo.mp4', type: 'VID', date: '05/02/2026' },
        { name: 'icone-app.svg', type: 'SVG', date: '01/02/2026' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
             <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Médiathèque</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium transition-colors">
                    <Plus size={18} /> Importer un média
                </button>
             </div>
             <div className="p-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                 {mediaItems.map((item, idx) => (
                     <div key={idx} className="group cursor-pointer">
                         <div className="aspect-square bg-gray-100 rounded-lg mb-2 flex items-center justify-center text-gray-400 group-hover:bg-gray-200 transition-colors relative overflow-hidden">
                             <ImageIcon size={32} />
                         </div>
                         <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                         <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                             <span>{item.type}</span>
                             <span>{item.date}</span>
                         </div>
                     </div>
                 ))}
             </div>
        </div>
    );
}

function NewsModule({ newsList, onSave, onDelete }: { newsList: NewsItem[], onSave: (n: NewsItem) => void, onDelete: (id: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = (Array.isArray(newsList) ? newsList : []).filter(n => (n.title || '').toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSaveClick = (status: 'draft' | 'published') => {
      const newNews: NewsItem = {
          id: currentNews.id || Math.random().toString(36).substr(2, 9),
          title: currentNews.title || 'Nouvelle actualité',
          category: currentNews.category || 'Actualité',
          date: currentNews.date || new Date().toISOString().split('T')[0],
          status,
          excerpt: currentNews.excerpt || '',
          image: currentNews.image || ''
      };
      onSave(newNews);
      setIsEditing(false);
  };

  if (isEditing) {
      return (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                      <button onClick={() => setIsEditing(false)} className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500">
                          <ArrowLeft size={18} />
                      </button>
                      <h2 className="text-xl font-bold">{currentNews.id ? 'Éditer l\'actualité' : 'Nouvelle actualité'}</h2>
                  </div>
                  <div className="flex items-center gap-3">
                      <button onClick={() => handleSaveClick('draft')} className="px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium">
                          Brouillon
                      </button>
                      <button onClick={() => handleSaveClick('published')} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium flex items-center gap-2">
                          <CheckCircle size={16} /> Publier
                      </button>
                  </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                  <div className="col-span-2 space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Titre de l'actualité</label>
                              <input 
                                  type="text" 
                                  value={currentNews.title || ''}
                                  onChange={e => setCurrentNews({...currentNews, title: e.target.value})}
                                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none" 
                                  placeholder="Ex: Nouvelle implantation à Lyon"
                              />
                          </div>
                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Image de l'actualité</label>
                              <div className="w-48 h-48 relative group border-2 border-dashed border-gray-200 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                                {currentNews.image ? (
                                  <>
                                    <img src={currentNews.image} alt="Main" className="w-full h-full object-cover" />
                                    <button onClick={() => setCurrentNews({...currentNews, image: ''})} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                      <Trash2 size={14} />
                                    </button>
                                  </>
                                ) : (
                                  <div className="text-gray-400 text-center p-4">
                                    <ImageIcon size={24} className="mx-auto mb-2" />
                                    <span className="text-xs">Ajouter l'image</span>
                                  </div>
                                )}
                                {!currentNews.image && (
                                  <input type="text" placeholder="Coller l'URL..." className="absolute bottom-0 w-full p-2 text-xs bg-white/90 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity outline-none focus:bg-white" onChange={e => setCurrentNews({...currentNews, image: e.target.value})} />
                                )}
                              </div>
                          </div>
                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Extrait court</label>
                              <textarea 
                                  rows={3}
                                  value={currentNews.excerpt || ''}
                                  onChange={e => setCurrentNews({...currentNews, excerpt: e.target.value})}
                                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57] outline-none" 
                                  placeholder="Texte accrocheur pour la carte..."
                              />
                          </div>
                      </div>
                  </div>

                  <div className="space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                          <h3 className="font-semibold text-gray-900 border-b border-gray-100 pb-3">Informations</h3>
                          <div>
                              <label className="block text-sm text-gray-600 mb-1">Catégorie</label>
                              <select 
                                  value={currentNews.category || 'Actualité'}
                                  onChange={e => setCurrentNews({...currentNews, category: e.target.value})}
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                              >
                                  <option value="Actualité">Actualité</option>
                                  <option value="Entreprise">Entreprise</option>
                                  <option value="Partenariat">Partenariat</option>
                                  <option value="Événement">Événement</option>
                              </select>
                          </div>
                          <div>
                              <label className="block text-sm text-gray-600 mb-1">Date</label>
                              <input 
                                  type="date"
                                  value={currentNews.date || new Date().toISOString().split('T')[0]}
                                  onChange={e => setCurrentNews({...currentNews, date: e.target.value})}
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                              />
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  }

  return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center">
              <div className="relative w-96">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                      type="text" 
                      placeholder="Rechercher une actualité..." 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#e26f57]/20 focus:border-[#e26f57]"
                  />
              </div>
              <button 
                  onClick={() => { setCurrentNews({}); setIsEditing(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium transition-colors"
              >
                  <Plus size={18} /> Ajouter une actualité
              </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
                      <tr>
                          <th className="px-6 py-4 font-medium w-16">Image</th>
                          <th className="px-6 py-4 font-medium">Titre</th>
                          <th className="px-6 py-4 font-medium">Catégorie</th>
                          <th className="px-6 py-4 font-medium">Date</th>
                          <th className="px-6 py-4 font-medium">Statut</th>
                          <th className="px-6 py-4 font-medium text-right">Actions</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                      {filteredNews.map(news => (
                          <tr key={news.id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="px-6 py-4">
                                  {news.image ? (
                                      <img src={news.image} alt={news.title} className="w-16 h-16 object-cover rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200" />
                                  ) : (
                                      <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-gray-400 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200">
                                          <ImageIcon size={16} />
                                      </div>
                                  )}
                              </td>
                              <td className="px-6 py-4 font-medium text-gray-900">{news.title}</td>
                              <td className="px-6 py-4">
                                  <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">{news.category}</span>
                              </td>
                              <td className="px-6 py-4 text-gray-500">{news.date}</td>
                              <td className="px-6 py-4">
                                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 w-fit ${
                                      news.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                                  }`}>
                                      <span className={`w-1.5 h-1.5 rounded-full ${news.status === 'published' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                                      {news.status === 'published' ? 'Publié' : 'Brouillon'}
                                  </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                  <div className="flex items-center justify-end gap-2">
                                      <button onClick={() => { setCurrentNews(news); setIsEditing(true); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Modifier">
                                          <Edit size={16} />
                                      </button>
                                      <button onClick={() => onDelete(news.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Supprimer">
                                          <Trash2 size={16} />
                                      </button>
                                  </div>
                              </td>
                          </tr>
                      ))}
                      {filteredNews.length === 0 && (
                          <tr>
                              <td colSpan={6} className="px-6 py-8 text-center text-gray-500">Aucune actualité trouvée.</td>
                          </tr>
                      )}
                  </tbody>
              </table>
          </div>
      </div>
  );
}

function BlogModule({ posts, onSave, onDelete }: { posts: BlogPost[], onSave: (p: BlogPost) => void, onDelete: (id: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveClick = (status: 'draft' | 'published') => {
      const newPost: BlogPost = {
          id: currentPost.id || Math.random().toString(36).substr(2, 9),
          title: currentPost.title || 'Sans titre',
          author: currentPost.author || 'Dorra',
          excerpt: currentPost.excerpt || '',
          content: currentPost.content || '',
          slug: currentPost.slug || '',
          status,
          createdAt: currentPost.createdAt || new Date().toISOString(),
          seoTitle: currentPost.seoTitle,
          seoDesc: currentPost.seoDesc,
          image: currentPost.image || '',
          category: currentPost.category || 'Général',
          readTime: currentPost.readTime || '5 min'
      };
      onSave(newPost);
      setIsEditing(false);
      setCurrentPost({});
  };

  const filteredPosts = (Array.isArray(posts) ? posts : []).filter(post => 
    (post.title || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (post.author || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-semibold text-lg">{currentPost.id ? 'Modifier article' : 'Nouvel article'}</h3>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Annuler
            </button>
            <button 
                onClick={() => handleSaveClick('draft')}
                className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Enregistrer Brouillon
            </button>
            <button 
                onClick={() => handleSaveClick('published')}
                className="px-4 py-2 text-sm bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42]"
            >
              Publier
            </button>
          </div>
        </div>
        <div className="p-8 space-y-6 max-w-4xl mx-auto">
          <input 
            type="text" 
            placeholder="Titre de l'article (H1)" 
            value={currentPost.title || ''}
            onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
            className="w-full text-3xl font-bold placeholder-gray-300 border-none focus:ring-0 outline-none"
          />
          <div className="flex gap-4">
              <input 
                  type="text" 
                  placeholder="Auteur" 
                  value={currentPost.author || ''}
                  onChange={e => setCurrentPost({...currentPost, author: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-1 focus:ring-[#e26f57] outline-none"
              />
              <input 
                  type="text" 
                  placeholder="Catégorie (ex: Branding)" 
                  value={currentPost.category || ''}
                  onChange={e => setCurrentPost({...currentPost, category: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-1 focus:ring-[#e26f57] outline-none"
              />
              <input 
                  type="text" 
                  placeholder="Temps de lecture (ex: 5 min)" 
                  value={currentPost.readTime || ''}
                  onChange={e => setCurrentPost({...currentPost, readTime: e.target.value})}
                  className="w-full px-4 py-2 bg-gray-50 rounded-lg border-none focus:ring-1 focus:ring-[#e26f57] outline-none"
              />
          </div>
          <div className="h-px bg-gray-100" />
          <textarea 
            placeholder="Extrait (meta description)..." 
            value={currentPost.excerpt || ''}
            onChange={e => setCurrentPost({...currentPost, excerpt: e.target.value})}
            className="w-full p-4 bg-gray-50 rounded-lg border-none resize-none h-24 focus:ring-1 focus:ring-[#e26f57]"
          />
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-4">
               <label className="block text-sm font-medium text-gray-700">Image de couverture</label>
               <div className="w-full aspect-[4/3] relative group border-2 border-dashed border-gray-200 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                  {currentPost.image ? (
                      <>
                        <img src={currentPost.image} className="w-full h-full object-cover" />
                        <button onClick={() => setCurrentPost({...currentPost, image: ''})} className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                          <Trash2 size={16} />
                        </button>
                      </>
                  ) : (
                      <div className="text-gray-400 text-center p-6">
                        <ImageIcon size={32} className="mx-auto mb-3" />
                        <span className="text-sm">Ajouter l'image de couverture</span>
                      </div>
                  )}
                  {!currentPost.image && (
                    <input type="text" 
                      placeholder="Coller l'URL de l'image ici..." 
                      value={currentPost.image || ''}
                      onChange={(e) => setCurrentPost({...currentPost, image: e.target.value})}
                      className="absolute bottom-0 left-0 right-0 p-3 text-sm bg-white/95 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity outline-none focus:bg-white text-center"
                    />
                  )}
               </div>
               
               {/* SEO Fields */}
               <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bloc SEO (Simulé)</h4>
                 <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Title SEO</label>
                    <input 
                        type="text" 
                        value={currentPost.seoTitle || ''}
                        onChange={e => setCurrentPost({...currentPost, seoTitle: e.target.value})}
                        className="w-full px-3 py-2 bg-white rounded-lg border border-gray-200 text-sm focus:border-[#e26f57] outline-none" 
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Meta Description</label>
                    <textarea 
                        value={currentPost.seoDesc || ''}
                        onChange={e => setCurrentPost({...currentPost, seoDesc: e.target.value})}
                        className="w-full px-3 py-2 bg-white rounded-lg border border-gray-200 text-sm resize-none h-20 focus:border-[#e26f57] outline-none" 
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-500">Slug</label>
                    <input 
                        type="text" 
                        value={currentPost.slug || ''}
                        onChange={e => setCurrentPost({...currentPost, slug: e.target.value})}
                        className="w-full px-3 py-2 bg-white rounded-lg border border-gray-200 text-sm focus:border-[#e26f57] outline-none" 
                    />
                 </div>
               </div>
             </div>

             <div className="space-y-4">
               <div className="space-y-1">
                 <label className="text-xs font-semibold text-gray-500 uppercase">Contenu (Éditeur Simulé)</label>
                 <textarea 
                    value={currentPost.content || ''}
                    onChange={e => setCurrentPost({...currentPost, content: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border border-gray-200 text-sm h-96 resize-none focus:border-[#e26f57] outline-none" 
                    placeholder="Commencez à rédiger..." 
                 />
               </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#e26f57]"
          />
        </div>
        <button 
          onClick={() => { setCurrentPost({}); setIsEditing(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium transition-colors"
        >
          <Plus size={18} />
          Nouvel article
        </button>
      </div>

      {/* List */}
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-6 py-3 font-medium w-16">Image</th>
            <th className="px-6 py-3 font-medium">Titre</th>
            <th className="px-6 py-3 font-medium">Auteur</th>
            <th className="px-6 py-3 font-medium">Statut</th>
            <th className="px-6 py-3 font-medium">Date</th>
            <th className="px-6 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {filteredPosts.length === 0 ? (
             <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">Aucun article trouvé.</td>
             </tr>
          ) : (
              filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                      {post.image ? (
                          <img src={post.image} alt={post.title} className="w-16 h-16 object-cover rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200" />
                      ) : (
                          <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-gray-400 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200">
                              <ImageIcon size={16} />
                          </div>
                      )}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{post.title}</td>
                  <td className="px-6 py-4 text-gray-600">{post.author}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {post.status === 'published' ? 'Publié' : 'Brouillon'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {(() => {
                      try {
                        const d = new Date(post.createdAt);
                        return isNaN(d.getTime()) ? post.createdAt : d.toLocaleDateString();
                      } catch (e) {
                        return post.createdAt;
                      }
                    })()}
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-3">
                    <button 
                        onClick={() => { setCurrentPost(post); setIsEditing(true); }}
                        className="text-[#e26f57] hover:underline font-medium flex items-center gap-1"
                    >
                        <Edit size={14} /> Éditer
                    </button>
                    <button 
                        onClick={() => onDelete(post.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                    >
                        <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function ProjectsModule({ projects, onSave, onDelete }: { projects: Project[], onSave: (p: Project) => void, onDelete: (id: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveClick = (status: 'draft' | 'published') => {
      const newProject: Project = {
          id: currentProject.id || Math.random().toString(36).substr(2, 9),
          name: currentProject.name || 'Nouveau projet',
          client: currentProject.client || '',
          problem: currentProject.problem || '',
          solution: currentProject.solution || '',
          results: currentProject.results || '',
          images: currentProject.images || [],
          status,
          createdAt: currentProject.createdAt || new Date().toISOString()
      };
      onSave(newProject);
      setIsEditing(false);
      setCurrentProject({});
  };

  const filteredProjects = (Array.isArray(projects) ? projects : []).filter(project => 
    (project.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (project.client || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-semibold text-lg">{currentProject.id ? 'Modifier projet' : 'Nouveau projet'}</h3>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Annuler (Simulation)
            </button>
            <button 
                onClick={() => handleSaveClick('draft')}
                className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Enregistrer
            </button>
            <button 
                onClick={() => handleSaveClick('published')}
                className="px-4 py-2 text-sm bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42]"
            >
              Publier
            </button>
          </div>
        </div>
        <div className="p-8 grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Nom du projet</label>
               <input 
                type="text" 
                value={currentProject.name || ''}
                onChange={e => setCurrentProject({...currentProject, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#e26f57] outline-none" 
               />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Client / Secteur</label>
               <input 
                type="text" 
                value={currentProject.client || ''}
                onChange={e => setCurrentProject({...currentProject, client: e.target.value})}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#e26f57] outline-none" 
               />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Problématique</label>
               <textarea 
                value={currentProject.problem || ''}
                onChange={e => setCurrentProject({...currentProject, problem: e.target.value})}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#e26f57] outline-none h-24 resize-none" 
               />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Solution proposée</label>
               <textarea 
                value={currentProject.solution || ''}
                onChange={e => setCurrentProject({...currentProject, solution: e.target.value})}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#e26f57] outline-none h-24 resize-none" 
               />
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Résultats (Chiffres clés)</label>
               <input 
                type="text" 
                value={currentProject.results || ''}
                onChange={e => setCurrentProject({...currentProject, results: e.target.value})}
                placeholder="+150% de trafic..." 
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-[#e26f57] outline-none mb-2" 
               />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium text-gray-700">Galerie Images (Mockups)</label>
               <div className="grid grid-cols-3 gap-2 mb-2">
                   {currentProject.images?.map((img, idx) => (
                       <div key={idx} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                           <img src={img} className="w-full h-full object-cover" />
                           <button 
                            onClick={() => {
                                const newImages = currentProject.images?.filter((_, i) => i !== idx);
                                setCurrentProject({...currentProject, images: newImages});
                            }}
                            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                           >
                               <X size={12} />
                           </button>
                       </div>
                   ))}
                   <div className="aspect-square border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-[#e26f57] hover:text-[#e26f57] transition-colors relative">
                        <Plus size={24} />
                        <span className="text-xs mt-1">Ajouter URL</span>
                        <input 
                            type="text" 
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    const val = (e.target as HTMLInputElement).value;
                                    if (val) {
                                        setCurrentProject({
                                            ...currentProject, 
                                            images: [...(currentProject.images || []), val]
                                        });
                                        (e.target as HTMLInputElement).value = '';
                                    }
                                }
                            }}
                            onBlur={(e) => {
                                const val = e.target.value;
                                if (val) {
                                    setCurrentProject({
                                        ...currentProject, 
                                        images: [...(currentProject.images || []), val]
                                    });
                                    e.target.value = '';
                                }
                            }}
                        />
                   </div>
               </div>
               <p className="text-xs text-gray-400">Collez une URL et appuyez sur Entrée (ou cliquez ailleurs)</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Toolbar */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Rechercher un projet..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#e26f57]"
          />
        </div>
        <button 
          onClick={() => { setCurrentProject({}); setIsEditing(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium transition-colors"
        >
          <Plus size={18} />
          Nouveau projet
        </button>
      </div>

      {/* Grid View */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length === 0 ? (
            <div className="col-span-3 text-center py-8 text-gray-500">Aucun projet trouvé.</div>
        ) : (
            filteredProjects.map((project) => (
            <div key={project.id} className="group border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-all">
                <div className="aspect-video bg-gray-100 relative">
                {project.images && project.images[0] ? (
                    <img src={project.images[0]} alt={project.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <ImageIcon size={32} />
                    </div>
                )}
                <div className={`absolute top-2 right-2 px-2 py-1 bg-white/90 backdrop-blur rounded text-xs font-medium ${
                    project.status === 'published' ? 'text-green-700' : 'text-gray-700'
                }`}>
                    {project.status === 'published' ? 'En ligne' : 'Brouillon'}
                </div>
                </div>
                <div className="p-4">
                <h3 className="font-semibold text-gray-900">{project.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{project.client}</p>
                <div className="flex justify-between items-center mt-4">
                    <button 
                        onClick={() => { setCurrentProject(project); setIsEditing(true); }}
                        className="text-sm text-[#e26f57] font-medium hover:underline"
                    >
                        Modifier
                    </button>
                    <button 
                        onClick={() => onDelete(project.id)}
                        className="text-xs text-gray-400 hover:text-red-500"
                    >
                        Supprimer
                    </button>
                </div>
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
}

function JobsModule({ jobs, onSave, onDelete }: { jobs: JobOffer[], onSave: (j: JobOffer) => void, onDelete: (id: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentJob, setCurrentJob] = useState<Partial<JobOffer>>({});
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveClick = (status: 'draft' | 'published') => {
    onSave({
      id: currentJob.id || Math.random().toString(36).substr(2, 9),
      title: currentJob.title || 'Nouveau poste',
      type: currentJob.type || 'CDI',
      location: currentJob.location || 'Paris',
      team: currentJob.team || 'Général',
      description: currentJob.description || '',
      status,
      image: currentJob.image,
      createdAt: currentJob.createdAt || new Date().toISOString(),
    } as JobOffer);
    setIsEditing(false);
    setCurrentJob({});
  };

  const filteredJobs = (Array.isArray(jobs) ? jobs : []).filter(j => (j.title || '').toLowerCase().includes(searchQuery.toLowerCase()));

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-semibold text-lg">{currentJob.id ? 'Modifier l\'offre' : 'Nouvelle offre d\'emploi'}</h3>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Annuler
            </button>
            <button 
                onClick={() => handleSaveClick('draft')}
                className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Enregistrer
            </button>
            <button 
                onClick={() => handleSaveClick('published')}
                className="px-4 py-2 text-sm bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42]"
            >
              Publier
            </button>
          </div>
        </div>
        <div className="p-8 space-y-6 max-w-4xl mx-auto">
           <input 
            type="text" 
            placeholder="Titre du poste (ex: Motion Designer 3D)" 
            value={currentJob.title || ''}
            onChange={e => setCurrentJob({...currentJob, title: e.target.value})}
            className="w-full text-3xl font-bold placeholder-gray-300 border-none focus:ring-0 outline-none"
          />
          <div className="h-px bg-gray-100" />
          
          <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-700">Type de contrat</label>
                 <input type="text" value={currentJob.type || ''} onChange={e => setCurrentJob({...currentJob, type: e.target.value})} placeholder="CDI, Stage, Freelance..." className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#e26f57]" />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-700">Localisation</label>
                 <input type="text" value={currentJob.location || ''} onChange={e => setCurrentJob({...currentJob, location: e.target.value})} placeholder="Paris, Remote..." className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#e26f57]" />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-700">Équipe / Pôle</label>
                 <input type="text" value={currentJob.team || ''} onChange={e => setCurrentJob({...currentJob, team: e.target.value})} placeholder="Tech, Design, Marketing..." className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#e26f57]" />
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Image d'illustration (Optionnelle)</label>
                <div className="w-full aspect-[4/3] relative group border-2 border-dashed border-gray-200 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                  {currentJob.image ? (
                    <>
                      <img src={currentJob.image} alt="Job" className="w-full h-full object-cover" />
                      <button onClick={() => setCurrentJob({...currentJob, image: ''})} className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        <Trash2 size={16} />
                      </button>
                    </>
                  ) : (
                    <div className="text-gray-400 text-center p-6">
                      <ImageIcon size={32} className="mx-auto mb-3" />
                      <span className="text-sm">Ajouter une image</span>
                    </div>
                  )}
                  {!currentJob.image && (
                    <input type="text" placeholder="Coller l'URL de l'image ici..." className="absolute bottom-0 left-0 right-0 p-3 text-sm bg-white/95 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity outline-none focus:bg-white text-center" onChange={e => setCurrentJob({...currentJob, image: e.target.value})} />
                  )}
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Description courte</label>
              <textarea 
                  placeholder="Décrivez brièvement le poste et les missions..." 
                  value={currentJob.description || ''}
                  onChange={e => setCurrentJob({...currentJob, description: e.target.value})}
                  className="w-full p-4 bg-gray-50 rounded-lg border-none resize-none h-full min-h-[200px] focus:ring-1 focus:ring-[#e26f57]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-3"><UserPlus className="text-[#e26f57]" /> Emplois</h2>
            <p className="text-gray-500 text-sm">Gérez les offres d'emploi et opportunités de carrière.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Rechercher une offre..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 border-none rounded-lg text-sm focus:ring-1 focus:ring-[#e26f57] outline-none"
                />
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-900 bg-gray-50 rounded-lg">
                <Filter size={18} />
            </button>
        </div>
        <button 
            onClick={() => { setCurrentJob({}); setIsEditing(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42] text-sm font-medium transition-colors w-full sm:w-auto justify-center"
        >
            <Plus size={18} /> Nouvelle offre
        </button>
      </div>

      {/* Jobs List */}
      <div className="divide-y divide-gray-100">
        {filteredJobs.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Aucune offre d'emploi trouvée.</div>
        ) : (
            filteredJobs.map((job) => (
            <div key={job.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex-1 flex gap-4 items-center">
                   {job.image ? (
                       <img src={job.image} alt={job.title} className="w-16 h-16 object-cover rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200 hidden sm:block" />
                   ) : (
                       <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-gray-400 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200 hidden sm:flex">
                           <Briefcase size={20} />
                       </div>
                   )}
                   <div>
                       <div className="flex items-center gap-3 mb-1">
                           <h3 className="font-bold text-gray-900 text-lg">{job.title}</h3>
                           <span className={`px-2 py-0.5 rounded text-xs font-medium ${job.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-700'}`}>
                               {job.status === 'published' ? 'Publiée' : 'Brouillon'}
                           </span>
                       </div>
                       <div className="flex items-center gap-4 text-sm text-gray-500">
                           <span className="flex items-center gap-1"><Briefcase size={14} /> {job.team}</span>
                           <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                           <span className="px-2 py-0.5 bg-gray-100 rounded text-xs">{job.type}</span>
                       </div>
                   </div>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => { setCurrentJob(job); setIsEditing(true); }}
                        className="px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-200 rounded hover:bg-gray-100 transition-colors flex items-center gap-2"
                    >
                        <Edit size={14} /> Modifier
                    </button>
                    <button 
                        onClick={() => onDelete(job.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                        title="Supprimer"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
}

// --- NEW MODULES ---

function NavigationModule() {
  const [links, setLinks] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentLink, setCurrentLink] = useState<any>({ label: '', href: '' });

  useEffect(() => {
    fetch(`${SERVER_URL}/navigation`).then(r => r.json()).then(async d => {
        if (!Array.isArray(d) || d.length === 0) {
            const defaultLinks = [
                { label: 'Accueil', href: '/' },
                { label: 'L\'agence', href: '/agence' },
                { label: 'Offres', href: '/offres' },
                { label: 'Portfolio', href: '/cas-clients' },
                { label: 'Magazine', href: '/blog' },
                { label: 'Glossaire', href: '/lexique' },
                { label: 'Nous rejoindre', href: '/rejoindre' },
            ];
            const seeds = defaultLinks.map(l => ({ ...l, id: Math.random().toString(36).substr(2, 9) }));
            await Promise.all(seeds.map(l => fetch(`${SERVER_URL}/navigation`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(l) })));
            setLinks(seeds);
        } else {
            setLinks(d);
        }
    }).catch(console.error);
  }, []);

  const handleSave = async () => {
    if (!currentLink.label || !currentLink.href) {
        toast.error("Veuillez remplir tous les champs.");
        return;
    }

    try {
        const isNew = !currentLink.id || currentLink.id.startsWith('temp-');
        const method = isNew ? 'POST' : 'PUT';
        
        const payload = { ...currentLink };
        if (isNew) {
            payload.id = Math.random().toString(36).substr(2, 9);
        }
        
        const url = isNew ? `${SERVER_URL}/navigation` : `${SERVER_URL}/navigation/${payload.id}`;

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!res.ok) throw new Error('Failed to save link');
        const savedLink = await res.json();

        if (method === 'PUT') {
            setLinks(links.map(l => l.id === savedLink.id ? savedLink : l));
            toast.success("Lien mis à jour !");
        } else {
            const newLinks = currentLink.id && currentLink.id.startsWith('temp-')
                ? links.map(l => l.id === currentLink.id ? savedLink : l)
                : [...links, savedLink];
            setLinks(newLinks);
            toast.success("Nouveau lien ajouté !");
        }
        setIsEditing(false);
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDelete = async (id: string) => {
    if (id.startsWith('temp-')) {
        setLinks(links.filter(l => l.id !== id));
        toast.success("Lien supprimé.");
        return;
    }
    
    try {
        const res = await fetch(`${SERVER_URL}/navigation/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        setLinks(links.filter(l => l.id !== id));
        toast.success("Lien supprimé.");
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">{currentLink.id ? 'Modifier le lien' : 'Ajouter un lien'}</h2>
          <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Texte du lien</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e26f57] outline-none"
              value={currentLink.label}
              onChange={(e) => setCurrentLink({ ...currentLink, label: e.target.value })}
              placeholder="Ex: Accueil"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL (ou #ancre)</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e26f57] outline-none"
              value={currentLink.href}
              onChange={(e) => setCurrentLink({ ...currentLink, href: e.target.value })}
              placeholder="Ex: #home ou /page"
            />
          </div>
          <div className="pt-4 flex gap-2">
            <button onClick={() => setIsEditing(false)} className="flex-1 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
              Annuler
            </button>
            <button onClick={handleSave} className="flex-1 px-4 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d45a42]">
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3"><Menu className="text-[#e26f57]" /> Menu de navigation</h2>
            <p className="text-gray-500">Gérez les liens affichés dans l'en-tête (header) de votre site.</p>
        </div>
        <button 
            onClick={() => { setCurrentLink({ label: '', href: '' }); setIsEditing(true); }}
            className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm font-medium hover:bg-[#d45a42] flex items-center gap-2"
        >
            <Plus size={16} /> Ajouter un lien
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
          {links.length === 0 ? (
              <p className="text-center text-gray-500 py-4">Aucun lien configuré.</p>
          ) : (
              <div className="space-y-2">
                  {links.map((link, index) => (
                      <div key={link.id || index} className="flex items-center justify-between bg-white p-3 rounded border border-gray-100 shadow-sm hover:border-gray-300 transition-colors">
                          <div className="flex items-center gap-4">
                              <div className="text-gray-400 cursor-move"><List size={16} /></div>
                              <div>
                                  <p className="font-medium text-gray-900">{link.label}</p>
                                  <p className="text-xs text-gray-500">{link.href}</p>
                              </div>
                          </div>
                          <div className="flex gap-2">
                              <button 
                                  onClick={() => { setCurrentLink(link); setIsEditing(true); }}
                                  className="p-1.5 text-gray-400 hover:text-[#e26f57] hover:bg-[#e26f57]/10 rounded transition-colors"
                              >
                                  <Edit size={16} />
                              </button>
                              <button 
                                  onClick={() => handleDelete(link.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                              >
                                  <Trash2 size={16} />
                              </button>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
    </div>
  );
}

function PagesModule({ content, onSave }: { content: any, onSave: (c: any) => void }) {
  const [editingPage, setEditingPage] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});

  const pagesSchema = [
    { 
      id: 'home', 
      title: 'Accueil', 
      desc: 'Hero section, CTA, Stats...',
      fields: [
        { key: 'heroTitle', label: 'Titre principal (Hero)', type: 'text' },
        { key: 'heroSubtitle', label: 'Sous-titre (Hero)', type: 'textarea' },
        { key: 'statsTitle', label: 'Titre de la section Statistiques', type: 'text' },
        { key: 'ctaTitle', label: 'Titre du Call-to-action', type: 'text' },
        { key: 'ctaSubtitle', label: 'Sous-titre du Call-to-action', type: 'textarea' },
      ]
    },
    { 
      id: 'agency', 
      title: 'L\'Agence', 
      desc: 'Histoire, Équipe, Valeurs...',
      fields: [
        { key: 'agencyHeroTitle', label: 'Titre de la page Agence', type: 'text' },
        { key: 'agencyHeroSubtitle', label: 'Sous-titre de la page Agence', type: 'textarea' },
        { key: 'valuesTitle', label: 'Titre section Valeurs', type: 'text' },
        { key: 'teamTitle', label: 'Titre section Équipe', type: 'text' }
      ]
    },
    { 
      id: 'footer', 
      title: 'Pied de page (Footer)', 
      desc: 'Textes du footer, Contact...',
      fields: [
        { key: 'footerAbout', label: 'Texte "À propos" du footer', type: 'textarea' },
        { key: 'footerContactTitle', label: 'Titre "Contact"', type: 'text' }
      ]
    }
  ];

  const handleEdit = (pageId: string) => {
    setEditingPage(pageId);
    setFormData(content[pageId] || {});
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSave = () => {
    onSave({ [editingPage!]: formData });
    setEditingPage(null);
  };

  if (editingPage) {
    const pageConfig = pagesSchema.find(p => p.id === editingPage);
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Édition : {pageConfig?.title}</h2>
          <div className="flex gap-2">
            <button onClick={() => setEditingPage(null)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Annuler
            </button>
            <button onClick={handleSave} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm flex items-center gap-2 hover:bg-[#d45a42]">
              <Save size={16} /> Enregistrer
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {pageConfig?.fields.map(field => (
             <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                {field.type === 'textarea' ? (
                   <textarea 
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none min-h-[100px]"
                     value={formData[field.key] || ''}
                     onChange={(e) => handleChange(field.key, e.target.value)}
                   />
                ) : (
                   <input 
                     type="text" 
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
                     value={formData[field.key] || ''}
                     onChange={(e) => handleChange(field.key, e.target.value)}
                   />
                )}
             </div>
          ))}
          <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mt-4 text-sm">
            Vos modifications seront appliquées instantanément sur la page en direct après enregistrement.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center animate-in fade-in slide-in-from-bottom-4">
      <Layout size={48} className="mx-auto mb-4 text-gray-300" />
      <h2 className="text-xl font-bold text-gray-900 mb-2">Pages & Contenus</h2>
      <p className="text-gray-500 mb-6">Gérez le contenu statique de toutes les pages de votre site.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left mt-8">
         {pagesSchema.map(page => (
             <div key={page.id} onClick={() => handleEdit(page.id)} className="p-4 border border-gray-200 rounded-lg hover:border-[#e26f57] cursor-pointer transition-colors group">
                <h3 className="font-bold text-gray-900 group-hover:text-[#e26f57] flex items-center justify-between">
                    {page.title}
                    <Edit size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-sm text-gray-500 mt-1">{page.desc}</p>
             </div>
         ))}
      </div>
    </div>
  );
}

function CasesModule() {
  const [cases, setCases] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentCase, setCurrentCase] = useState<any>({});
  
  const fetchCases = async () => {
    try {
      const r = await fetch(`${SERVER_URL}/cases`);
      const d = await r.json();
      if (Array.isArray(d) && d.length > 0) {
        setCases(d);
      } else {
        const seedCases = caseStudies.map(cs => ({
            id: cs.id.toString() || Math.random().toString(36).substr(2, 9),
            title: cs.title,
            client: cs.client,
            category: cs.category,
            image: cs.image,
            excerpt: cs.excerpt,
            date: cs.date || new Date().toISOString(),
            status: 'published'
        }));
        await Promise.all(seedCases.map(c => fetch(`${SERVER_URL}/cases`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) })));
        setCases(seedCases);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchCases(); }, []);

  const handleSave = async () => {
    try {
        const isNew = !currentCase.id;
        const payload = {
            ...currentCase,
            id: currentCase.id || Math.random().toString(36).substr(2, 9)
        };
        const method = isNew ? 'POST' : 'PUT';
        const url = isNew ? `${SERVER_URL}/cases` : `${SERVER_URL}/cases/${payload.id}`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        toast.success("Cas client sauvegardé !");
        setIsEditing(false);
        fetchCases();
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/cases/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        toast.success("Cas client supprimé.");
        fetchCases();
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">{currentCase.id ? 'Modifier le cas client' : 'Ajouter un cas client'}</h2>
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
              Annuler
            </button>
            <button onClick={handleSave} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm flex items-center gap-2 hover:bg-[#d45a42]">
              <Save size={16} /> Enregistrer
            </button>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={currentCase.title || ''} onChange={e => setCurrentCase({...currentCase, title: e.target.value})} placeholder="Titre du projet" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={currentCase.client || ''} onChange={e => setCurrentCase({...currentCase, client: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={currentCase.category || ''} onChange={e => setCurrentCase({...currentCase, category: e.target.value})} placeholder="Identité Visuelle, Web Design..." />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Photos du projet</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
              {/* Main Image */}
              <div className="relative group aspect-square border-2 border-dashed border-gray-200 rounded-xl overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                {currentCase.image ? (
                  <>
                    <img src={currentCase.image} alt="Main" className="w-full h-full object-cover" />
                    <button onClick={() => setCurrentCase({...currentCase, image: ''})} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={14} />
                    </button>
                  </>
                ) : (
                  <div className="text-gray-400 text-center p-4">
                    <ImageIcon size={24} className="mx-auto mb-2" />
                    <span className="text-xs">Image principale</span>
                  </div>
                )}
                {!currentCase.image && (
                  <input type="text" placeholder="URL..." className="absolute bottom-0 w-full p-2 text-xs bg-white/90 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" onChange={e => setCurrentCase({...currentCase, image: e.target.value})} />
                )}
              </div>
              
              {/* Secondary Images (Gallery) */}
              {(currentCase.images || []).map((imgUrl: string, idx: number) => (
                <div key={idx} className="relative group aspect-square border border-gray-200 rounded-xl overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                  <img src={imgUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                  <button onClick={() => {
                    const newImages = [...(currentCase.images || [])];
                    newImages.splice(idx, 1);
                    setCurrentCase({...currentCase, images: newImages});
                  }} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              
              {/* Add New Image */}
              <div className="relative group aspect-square border-2 border-dashed border-gray-200 rounded-xl overflow-hidden flex flex-col items-center justify-center hover:border-[#e26f57] transition-colors">
                <div className="text-gray-400 text-center p-4">
                  <Plus size={24} className="mx-auto mb-2" />
                  <span className="text-xs">Ajouter</span>
                </div>
                <input 
                  type="text" 
                  placeholder="Coller l'URL et Entrée" 
                  className="absolute bottom-0 w-full p-2 text-xs bg-white/90 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity" 
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const val = (e.target as HTMLInputElement).value;
                      if (val) {
                        setCurrentCase({...currentCase, images: [...(currentCase.images || []), val]});
                        (e.target as HTMLInputElement).value = '';
                      }
                    }
                  }} 
                />
              </div>
            </div>
            <p className="text-xs text-gray-500">Ajoutez une image principale et des photos supplémentaires pour la galerie. Appuyez sur Entrée après avoir collé l'URL pour l'ajouter.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Résumé</label>
            <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg h-24" value={currentCase.excerpt || ''} onChange={e => setCurrentCase({...currentCase, excerpt: e.target.value})} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3"><Briefcase className="text-[#e26f57]" /> Portfolio</h2>
            <p className="text-gray-500">Mettez en valeur vos meilleures réalisations.</p>
        </div>
        <button onClick={() => { setCurrentCase({}); setIsEditing(true); }} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm font-medium hover:bg-[#d45a42] flex items-center gap-2">
            <Plus size={16} /> Ajouter
        </button>
      </div>
      
      {cases.length === 0 ? (
          <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl">
            <p>Aucun cas client pour le moment.</p>
          </div>
      ) : (
          <div className="grid gap-4">
              {cases.map(c => (
                  <div key={c.id} className="p-4 border border-gray-100 rounded-lg flex justify-between items-center hover:border-gray-200 transition-colors">
                      <div className="flex items-center gap-4">
                          {c.image || (c.images && c.images[0]) ? (
                              <img src={c.image || c.images[0]} alt={c.title} className="w-16 h-16 object-cover rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200" />
                          ) : (
                              <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-gray-400 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-200">
                                  <ImageIcon size={20} />
                              </div>
                          )}
                          <div>
                              <p className="font-medium text-gray-900">{c.title || 'Sans titre'}</p>
                              <p className="text-sm text-gray-500">{c.category} - {c.client}</p>
                          </div>
                      </div>
                      <div className="flex gap-2">
                          <button onClick={() => { setCurrentCase(c); setIsEditing(true); }} className="p-1.5 text-gray-400 hover:text-[#e26f57] hover:bg-[#e26f57]/10 rounded transition-colors">
                              <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(c.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                              <Trash2 size={16} />
                          </button>
                      </div>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}

function FaqModule() {
  const [faq, setFaq] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentFaq, setCurrentFaq] = useState<any>({});
  
  const fetchFaq = async () => {
    try {
      const r = await fetch(`${SERVER_URL}/faq`);
      const d = await r.json();
      if (Array.isArray(d) && d.length > 0) {
        setFaq(d);
      } else {
        // Auto-seed FAQ
        const seedFaq = [
          { id: '1', question: 'Quels sont vos délais de réalisation ?', answer: 'Les délais varient selon la complexité du projet. En moyenne, un site vitrine demande 4 à 6 semaines, une application web 8 à 12 semaines. Nous établissons un planning détaillé lors du lancement du projet et nous nous engageons à respecter les deadlines convenues.' },
          { id: '2', question: 'Proposez-vous un accompagnement après livraison ?', answer: 'Absolument ! Nous proposons différentes formules de maintenance et d\'accompagnement post-livraison : corrections de bugs, évolutions fonctionnelles, support technique, formation de vos équipes, optimisations continues. Notre objectif est d\'être votre partenaire sur le long terme.' },
          { id: '3', question: 'Comment se déroule un projet chez Soon ?', answer: 'Notre méthodologie agile se déroule en 5 phases : (1) Découverte et audit - nous analysons vos besoins et objectifs, (2) Stratégie et wireframes - nous définissons l\'architecture et les parcours utilisateurs, (3) Design - nous créons les maquettes UI/UX, (4) Développement - nous codons votre solution, (5) Tests et déploiement - nous assurons la qualité et la mise en production.' },
          { id: '4', question: 'Quels sont vos tarifs ?', answer: 'Nos tarifs sont adaptés à chaque projet en fonction de sa complexité, des fonctionnalités souhaitées et du niveau de personnalisation. Un site vitrine débute à partir de 5 000€, une application web à partir de 15 000€. Nous proposons toujours un devis détaillé et transparent après une première analyse de vos besoins.' },
          { id: '5', question: 'Travaillez-vous avec des entreprises de toutes tailles ?', answer: 'Oui ! Nous accompagnons aussi bien des startups en phase de lancement que des PME et des grands groupes. Chaque projet est unique et nous adaptons notre approche à votre maturité digitale et vos objectifs business.' },
          { id: '6', question: 'Assurez-vous le référencement (SEO) de nos sites ?', answer: 'Le SEO fait partie intégrante de notre approche. Nous optimisons systématiquement la structure technique, les performances, et le contenu de vos sites pour favoriser leur référencement naturel. Nous proposons également des prestations SEO avancées : audit SEO, stratégie de contenu, netlinking, suivi des positions.' }
        ];
        await Promise.all(seedFaq.map(f => fetch(`${SERVER_URL}/faq`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })));
        setFaq(seedFaq);
      }
    } catch(err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchFaq(); }, []);

  const handleSave = async () => {
    try {
        const isNew = !currentFaq.id;
        const payload = {
            ...currentFaq,
            id: currentFaq.id || Math.random().toString(36).substr(2, 9)
        };
        const method = isNew ? 'POST' : 'PUT';
        const url = isNew ? `${SERVER_URL}/faq` : `${SERVER_URL}/faq/${payload.id}`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        toast.success("Question sauvegardée !");
        setIsEditing(false);
        fetchFaq();
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/faq/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        toast.success("Question supprimée.");
        fetchFaq();
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">{currentFaq.id ? 'Modifier la question' : 'Ajouter une question'}</h2>
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Annuler</button>
            <button onClick={handleSave} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm flex items-center gap-2 hover:bg-[#d45a42]"><Save size={16} /> Enregistrer</button>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={currentFaq.question || ''} onChange={e => setCurrentFaq({...currentFaq, question: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Réponse</label>
            <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg h-32" value={currentFaq.answer || ''} onChange={e => setCurrentFaq({...currentFaq, answer: e.target.value})} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3"><FileText className="text-[#e26f57]" /> FAQ</h2>
            <p className="text-gray-500">Gérez les questions fréquentes.</p>
        </div>
        <button onClick={() => { setCurrentFaq({}); setIsEditing(true); }} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm font-medium hover:bg-[#d45a42] flex items-center gap-2">
            <Plus size={16} /> Ajouter
        </button>
      </div>
      
      {faq.length === 0 ? (
          <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl">
            <p>Aucune question pour le moment.</p>
          </div>
      ) : (
          <div className="grid gap-4">
              {faq.map(f => (
                  <div key={f.id} className="p-4 border border-gray-100 rounded-lg flex justify-between items-center hover:border-gray-200 transition-colors">
                      <span className="font-medium">{f.question || 'Sans titre'}</span>
                      <div className="flex gap-2">
                          <button onClick={() => { setCurrentFaq(f); setIsEditing(true); }} className="p-1.5 text-gray-400 hover:text-[#e26f57] hover:bg-[#e26f57]/10 rounded transition-colors"><Edit size={16} /></button>
                          <button onClick={() => handleDelete(f.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"><Trash2 size={16} /></button>
                      </div>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}

function SettingsModule({ settings, onSave }: { settings: any, onSave: (s: any) => void }) {
  const [formData, setFormData] = useState<any>({
    siteName: 'Soon Agency',
    contactEmail: 'contact@soon-agency.com',
    contactPhone: '+33 1 23 45 67 89',
    address: '123 Avenue des Champs-Élysées, 75008 Paris',
    socialLinkedIn: 'https://linkedin.com/company/soon',
    socialInstagram: 'https://instagram.com/soon',
    socialTwitter: 'https://twitter.com/soon',
    seoTitle: 'Soon - Agence de communication 360°',
    seoDescription: 'Agence créative globale pour les marques audacieuses.',
    ...settings
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(formData);
    setIsSaving(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
        <Settings size={24} className="text-[#e26f57]" />
        <div>
          <h2 className="text-lg font-bold text-gray-900">Paramètres généraux</h2>
          <p className="text-sm text-gray-500">Configuration globale du site</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Informations générales */}
        <section>
          <h3 className="text-md font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={18} className="text-gray-400" />
            Informations principales
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom du site</label>
              <input 
                type="text" 
                value={formData.siteName || ''} 
                onChange={e => setFormData({...formData, siteName: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email de contact</label>
              <input 
                type="email" 
                value={formData.contactEmail || ''} 
                onChange={e => setFormData({...formData, contactEmail: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input 
                type="text" 
                value={formData.contactPhone || ''} 
                onChange={e => setFormData({...formData, contactPhone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Adresse postale</label>
              <textarea 
                value={formData.address || ''} 
                onChange={e => setFormData({...formData, address: e.target.value})}
                rows={2}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none resize-none"
              />
            </div>
          </div>
        </section>

        {/* SEO */}
        <section>
          <h3 className="text-md font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Search size={18} className="text-gray-400" />
            Référencement (SEO)
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre SEO par défaut</label>
              <input 
                type="text" 
                value={formData.seoTitle || ''} 
                onChange={e => setFormData({...formData, seoTitle: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description SEO par défaut</label>
              <textarea 
                value={formData.seoDescription || ''} 
                onChange={e => setFormData({...formData, seoDescription: e.target.value})}
                rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none resize-none"
              />
            </div>
          </div>
        </section>

        {/* Réseaux sociaux */}
        <section>
          <h3 className="text-md font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Globe size={18} className="text-gray-400" />
            Réseaux Sociaux
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL LinkedIn</label>
              <input 
                type="url" 
                value={formData.socialLinkedIn || ''} 
                onChange={e => setFormData({...formData, socialLinkedIn: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL Instagram</label>
              <input 
                type="url" 
                value={formData.socialInstagram || ''} 
                onChange={e => setFormData({...formData, socialInstagram: e.target.value})}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e26f57] focus:border-[#e26f57] outline-none"
              />
            </div>
          </div>
        </section>

        <div className="pt-6 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-[#e26f57] text-white rounded-lg hover:bg-[#d05c45] transition-colors disabled:opacity-50"
          >
            <Save size={18} /> {isSaving ? 'Enregistrement...' : 'Enregistrer les paramètres'}
          </button>
        </div>
      </form>
    </div>
  );
}

function LexiqueModule() {
  const [lexique, setLexique] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>({});
  
  const fetchLexique = async () => {
    try {
      const r = await fetch(`${SERVER_URL}/lexique`);
      const d = await r.json();
      if (Array.isArray(d) && d.length > 0) {
        setLexique(d);
      } else {
        const defaultTerms = [
          { term: 'A/B Testing', definition: 'Méthode de comparaison de deux versions d\'une campagne ou d\'une page web pour optimiser les performances et l\'acquisition.' },
          { term: 'Accessibilité (a11y)', definition: 'Pratique consistant à rendre les sites web et interfaces utilisables par tous, y compris les personnes en situation de handicap.' },
          { term: 'Acquisition', definition: 'Stratégie visant à attirer de nouveaux prospects et clients via différents canaux (SEO, SEA, Social Ads).' },
          { term: 'Affordance', definition: 'Capacité d\'un objet ou d\'une interface à suggérer sa propre utilisation (ex: un bouton avec une ombre qui a l\'air cliquable).' },
          { term: 'Audit', definition: 'Analyse approfondie de la communication, du site web ou de l\'image de marque pour identifier les axes d\'amélioration.' },
          { term: 'Baseline', definition: 'Slogan ou phrase d\'accroche qui accompagne souvent un logo pour expliciter le positionnement de la marque.' },
          { term: 'Branding', definition: 'Création et gestion de l\'identité d\'une marque (logo, valeurs, charte graphique) pour la rendre unique et mémorable.' },
          { term: 'B2B / B2C', definition: 'Business to Business (entreprises) / Business to Consumer (particuliers), désignant la cible d\'une stratégie de communication.' },
          { term: 'Charte Graphique', definition: 'Document de référence contenant toutes les règles d\'utilisation des éléments visuels d\'une marque (logo, couleurs, typographies).' },
          { term: 'CMJN / RVB', definition: 'Modes colorimétriques. CMJN (Cyan, Magenta, Jaune, Noir) pour l\'impression, RVB (Rouge, Vert, Bleu) pour les écrans.' },
          { term: 'Contraste', definition: 'Différence visuelle entre deux éléments (couleur, taille, forme) permettant de hiérarchiser l\'information.' },
          { term: 'Copywriting', definition: 'L\'art de rédiger des textes persuasifs dans le but d\'informer, de convaincre ou de vendre.' },
          { term: 'Design System', definition: 'Ensemble de composants réutilisables et de règles visant à maintenir une cohérence visuelle sur tous les supports digitaux.' },
          { term: 'Direction Artistique', definition: 'Conception visuelle et esthétique globale d\'un projet de communication, garantissant la cohérence du message.' },
          { term: 'DPI / PPI', definition: 'Dots Per Inch / Pixels Per Inch. Mesure de la résolution d\'une image, cruciale pour l\'impression ou le web.' },
          { term: 'E-réputation', definition: 'L\'image et la notoriété d\'une marque sur internet, façonnées par les avis, les réseaux sociaux et les médias.' },
          { term: 'Engagement', definition: 'Mesure de l\'interaction (likes, partages, commentaires) entre une communauté et les contenus d\'une marque.' },
          { term: 'Espace négatif', definition: 'L\'espace vide intentionnel autour des éléments d\'un design pour aérer la composition et guider l\'œil.' },
          { term: 'Fil Rouge', definition: 'Le concept ou message central qui relie toutes les actions d\'une campagne de communication 360°.' },
          { term: 'Flat Design', definition: 'Style de design graphique minimaliste caractérisé par l\'absence d\'effets de profondeur (pas d\'ombres, de dégradés ou de textures).' },
          { term: 'Funnel de conversion', definition: 'Parcours qu\'emprunte un prospect, de la découverte de la marque jusqu\'à l\'action finale (achat, contact).' },
          { term: 'Grille (Grid)', definition: 'Structure invisible composée de lignes et de colonnes, utilisée pour aligner et organiser les éléments d\'une mise en page.' },
          { term: 'Growth Hacking', definition: 'Ensemble de techniques marketing innovantes visant à générer une croissance rapide à moindre coût.' },
          { term: 'Guidelines', definition: 'Lignes directrices définissant les bonnes pratiques pour l\'utilisation de l\'identité de marque ou la création de contenu.' },
          { term: 'Hashtag', definition: 'Mot-clé précédé du symbole #, utilisé sur les réseaux sociaux pour catégoriser le contenu et augmenter sa visibilité.' },
          { term: 'Header', definition: 'La partie supérieure d\'un site web, contenant généralement le logo, le menu de navigation et un appel à l\'action.' },
          { term: 'Hiérarchie visuelle', definition: 'Organisation des éléments graphiques pour guider l\'œil de l\'utilisateur vers les informations les plus importantes en premier.' },
          { term: 'Iconographie', definition: 'Ensemble des icônes et symboles visuels utilisés dans une interface ou une identité de marque pour faciliter la compréhension.' },
          { term: 'Identité Visuelle', definition: 'L\'ensemble des éléments graphiques (logo, couleurs, typographies) qui permettent d\'identifier immédiatement une marque.' },
          { term: 'Inbound Marketing', definition: 'Stratégie visant à attirer les clients vers soi en créant du contenu utile et pertinent, plutôt que d\'aller les chercher.' },
          { term: 'Jingle', definition: 'Courte séquence sonore ou musicale associée à une marque pour renforcer sa reconnaissance auditive.' },
          { term: 'Journey (Customer)', definition: 'Le parcours client, regroupant toutes les étapes et interactions d\'un utilisateur avec une marque.' },
          { term: 'Kerning', definition: 'Ajustement de l\'espacement (l\'approche) entre deux lettres spécifiques pour équilibrer l\'esthétique d\'un mot.' },
          { term: 'KPI', definition: 'Key Performance Indicator. Indicateurs clés de performance utilisés pour mesurer l\'efficacité d\'une campagne de communication.' },
          { term: 'Key Visual', definition: 'Image clé ou visuel principal qui sert de base pour décliner une campagne sur différents supports.' },
          { term: 'Landing Page', definition: 'Page d\'atterrissage spécifiquement conçue pour convertir les visiteurs après avoir cliqué sur une annonce ou un lien.' },
          { term: 'Lead', definition: 'Un contact commercial ou prospect ayant manifesté un intérêt pour un produit ou service, souvent en laissant ses coordonnées.' },
          { term: 'Logotype', definition: 'Représentation graphique d\'une marque, qui peut être typographique (mot) ou symbolique (icône).' },
          { term: 'Lorem Ipsum', definition: 'Faux texte standardisé utilisé par les designers pour calibrer les mises en page avant d\'intégrer le contenu final.' },
          { term: 'Mockup', definition: 'Maquette ou simulation visuelle d\'un produit, d\'un site web ou d\'un support imprimé pour se projeter avant production.' },
          { term: 'Moodboard', definition: 'Planche tendance regroupant des images, couleurs, typographies et textures pour définir la direction artistique d\'un projet.' },
          { term: 'Motion Design', definition: 'L\'art de donner vie à des éléments graphiques par l\'animation vidéo, très utilisé en communication digitale et 360°.' },
          { term: 'Naming', definition: 'Processus créatif et stratégique consistant à trouver le nom idéal pour une marque, un produit ou un service.' },
          { term: 'Newsletter', definition: 'E-mail informatif ou promotionnel envoyé régulièrement à une liste d\'abonnés pour maintenir le lien et fidéliser.' },
          { term: 'Omnicanal', definition: 'Stratégie de communication qui mobilise et synchronise tous les canaux de contact (physiques et digitaux) pour une expérience fluide.' },
          { term: 'Outbound Marketing', definition: 'Marketing sortant, technique traditionnelle consistant à aller chercher le client via la publicité, l\'e-mailing ou la prospection.' },
          { term: 'Pantone', definition: 'Système de standardisation des couleurs mondialement utilisé, principalement dans l\'impression, pour garantir l\'exactitude d\'une teinte.' },
          { term: 'Persona', definition: 'Profil type d\'un client idéal, basé sur des données réelles et des comportements, pour mieux cibler les messages.' },
          { term: 'Pitch', definition: 'Présentation courte et percutante d\'un projet, d\'une idée ou d\'une agence pour convaincre rapidement un interlocuteur.' },
          { term: 'Prototype', definition: 'Modèle interactif d\'un site ou d\'une application permettant de tester la navigation et les fonctionnalités avant le développement.' },
          { term: 'QA (Quality Assurance)', definition: 'Tests rigoureux menés avant la mise en ligne d\'un site web pour s\'assurer qu\'il n\'y a aucun bug.' },
          { term: 'Qualification de leads', definition: 'Processus d\'évaluation des prospects pour déterminer leur potentiel et leur niveau de maturité avant de les contacter.' },
          { term: 'Rebranding', definition: 'Refonte stratégique de l\'identité d\'une marque pour lui donner un nouveau souffle ou la repositionner sur son marché.' },
          { term: 'Responsive Design', definition: 'Technique de conception web garantissant qu\'une interface s\'adapte parfaitement à toutes les tailles d\'écrans (mobile, tablette, desktop).' },
          { term: 'ROI', definition: 'Return On Investment (Retour sur Investissement). Mesure de la rentabilité des actions de communication menées.' },
          { term: 'SEO / SEA', definition: 'Search Engine Optimization (référencement naturel) et Search Engine Advertising (référencement payant) pour être visible sur Google.' },
          { term: 'Serif / Sans Serif', definition: 'Typographies avec empattements (Serif, aspect traditionnel) ou sans empattements (Sans Serif, aspect moderne et épuré).' },
          { term: 'Storytelling', definition: 'L\'art de raconter une histoire autour d\'une marque pour susciter l\'émotion et capter l\'attention de l\'audience.' },
          { term: 'SVG', definition: 'Scalable Vector Graphics. Format d\'image vectorielle idéal pour le web, car il s\'adapte à toutes les tailles sans perte de qualité.' },
          { term: 'Tone of Voice', definition: 'Le ton de voix, la personnalité et le style rédactionnel adoptés par une marque pour communiquer avec son audience.' },
          { term: 'Tracking', definition: 'Suivi du comportement des utilisateurs sur un site web ou une application pour analyser les performances des campagnes.' },
          { term: 'Typographie', definition: 'L\'art et la technique de sélectionner, d\'agencer et de mettre en forme des caractères pour rendre le texte lisible et esthétique.' },
          { term: 'UGC', definition: 'User Generated Content. Contenus créés par les utilisateurs ou clients, souvent utilisés par les marques pour plus d\'authenticité.' },
          { term: 'UX / UI Design', definition: 'User Experience (expérience utilisateur) et User Interface (interface utilisateur) pour concevoir des parcours intuitifs et esthétiques.' },
          { term: 'Vectoriel', definition: 'Type d\'image mathématique (contrairement au matriciel/pixels) qui peut être redimensionnée à l\'infini sans perte de qualité.' },
          { term: 'Veille', definition: 'Surveillance constante des tendances du marché, des concurrents et des innovations pour rester compétitif.' },
          { term: 'Viralité', definition: 'Capacité d\'un contenu à se propager très rapidement sur internet grâce aux partages massifs des internautes.' },
          { term: 'Webdesign', definition: 'Conception de l\'interface visuelle et de l\'ergonomie d\'un site internet, mêlant esthétique et fonctionnalité.' },
          { term: 'Wireframe', definition: 'Maquette fonctionnelle (ou schéma) d\'une page web définissant la structure et l\'emplacement des éléments avant le design.' },
          { term: 'X-Channel', definition: 'Stratégie Cross-Channel où les différents canaux de communication interagissent entre eux pour guider le consommateur.' },
          { term: 'XML', definition: 'Extensible Markup Language. Langage informatique permettant de structurer et d\'échanger des données entre différents systèmes.' },
          { term: 'Yield Management', definition: 'Optimisation de la tarification et de l\'allocation des ressources en temps réel pour maximiser les revenus.' },
          { term: 'YouTube Ads', definition: 'Formats publicitaires vidéo diffusés sur la plateforme YouTube pour accroître la notoriété et l\'acquisition.' },
          { term: 'Zone de flottaison', definition: 'La ligne virtuelle qui sépare la partie visible d\'une page web de celle qui nécessite de scroller vers le bas.' },
          { term: 'Z-Pattern', definition: 'Modèle de lecture en forme de "Z" souvent utilisé en webdesign pour guider naturellement l\'œil de l\'internaute.' }
        ];
        const seed = defaultTerms.map(t => ({ ...t, id: Math.random().toString(36).substr(2, 9) }));
        await Promise.all(seed.map(t => fetch(`${SERVER_URL}/lexique`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(t) })));
        setLexique(seed);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchLexique(); }, []);

  const handleSave = async () => {
    try {
        const isNew = !currentItem.id;
        const payload = {
            ...currentItem,
            id: currentItem.id || Math.random().toString(36).substr(2, 9)
        };
        const method = isNew ? 'POST' : 'PUT';
        const url = isNew ? `${SERVER_URL}/lexique` : `${SERVER_URL}/lexique/${payload.id}`;
        
        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!res.ok) throw new Error('Failed to save');
        toast.success("Terme sauvegardé !");
        setIsEditing(false);
        fetchLexique();
    } catch (err) {
        toast.error("Erreur lors de la sauvegarde.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
        const res = await fetch(`${SERVER_URL}/lexique/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Failed to delete');
        toast.success("Terme supprimé.");
        fetchLexique();
    } catch (err) {
        toast.error("Erreur lors de la suppression.");
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">{currentItem.id ? 'Modifier le terme' : 'Ajouter un terme'}</h2>
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Annuler</button>
            <button onClick={handleSave} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm flex items-center gap-2 hover:bg-[#d45a42]"><Save size={16} /> Enregistrer</button>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Terme</label>
            <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={currentItem.term || ''} onChange={e => setCurrentItem({...currentItem, term: e.target.value})} placeholder="Ex: SEO" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Définition</label>
            <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg h-24" value={currentItem.definition || ''} onChange={e => setCurrentItem({...currentItem, definition: e.target.value})} />
          </div>
        </div>
      </div>
    );
  }

  const sortedLexique = [...lexique].sort((a, b) => (a.term || '').localeCompare(b.term || ''));
  const groupedLexique = sortedLexique.reduce((acc, curr) => {
    const letter = (curr.term || '#')[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(curr);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-3"><List className="text-[#e26f57]" /> Lexique</h2>
            <p className="text-gray-500">Gérez le vocabulaire métier ({lexique.length} termes au total).</p>
        </div>
        <button onClick={() => { setCurrentItem({}); setIsEditing(true); }} className="px-4 py-2 bg-[#e26f57] text-white rounded-lg text-sm font-medium hover:bg-[#d45a42] flex items-center gap-2">
            <Plus size={16} /> Ajouter
        </button>
      </div>
      
      {lexique.length === 0 ? (
          <div className="text-center py-12 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl">
            <p>Aucun terme pour le moment.</p>
          </div>
      ) : (
          <div className="space-y-8">
              {Object.keys(groupedLexique).sort().map(letter => (
                  <div key={letter}>
                      <h3 className="text-xl font-bold text-[#e26f57] mb-4 border-b border-gray-100 pb-2">{letter}</h3>
                      <div className="grid gap-3">
                          {groupedLexique[letter].map(l => (
                              <div key={l.id} className="p-4 border border-gray-100 rounded-lg flex justify-between items-center hover:border-gray-200 transition-colors bg-gray-50/50">
                                  <div>
                                      <p className="font-bold text-gray-900">{l.term || 'Sans titre'}</p>
                                      <p className="text-sm text-gray-600 mt-1 max-w-3xl">{l.definition}</p>
                                  </div>
                                  <div className="flex gap-2 shrink-0">
                                      <button onClick={() => { setCurrentItem(l); setIsEditing(true); }} className="p-2 text-gray-400 hover:text-[#e26f57] hover:bg-[#e26f57]/10 rounded-lg transition-colors"><Edit size={18} /></button>
                                      <button onClick={() => handleDelete(l.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              ))}
          </div>
      )}
    </div>
  );
}
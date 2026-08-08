import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, ChevronRight, X, Sparkles, Tag } from 'lucide-react';
import { Language, BlogPost } from '../types';
import { translations } from '../translations';

interface BlogSectionProps {
  lang: Language;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  lang,
  isOpenModal,
  onCloseModal,
}) => {
  const t = translations[lang];

  const posts: BlogPost[] = [
    {
      id: 'post-1',
      title: 'Guía Completa de Permisos para Sacos de Escombro y Contenedores en Madrid (2026)',
      date: '02 Agosto 2026',
      excerpt: '¿Vas a realizar una reforma en casa? Descubre cuándo necesitas solicitar licencia de ocupación de vía pública en la Ayuntamiento de Madrid y cómo evitar multas.',
      category: 'Normativa Madrid',
      readTime: '4 min lectura',
      content: [
        'Realizar una reforma en la Comunidad de Madrid requiere cumplir con la normativa municipal de gestión de residuos de la construcción y demolición (RCD).',
        'Si colocas un contenedor o saco de escombros en la acera o calzada, debes solicitar la tasa correspondiente de ocupación de la vía pública. Sin embargo, si contratas un servicio de retirada directa con camión en el mismo día, el proceso es más rápido y económico.',
        'En EL CHATARRERO nos encargamos del transporte directo autorizado a plantas de reciclaje oficiales, entregando justificante de vertido homologado.'
      ]
    },
    {
      id: 'post-2',
      title: '¿Cómo separar y clasificar los materiales de una demolición?',
      date: '28 Julio 2026',
      excerpt: 'Clasificar correctamente ladrillo, yeso, azulejo y hierro ayuda al medio ambiente y reduce considerablemente el coste del transporte a punto limpio.',
      category: 'Reciclaje y Medio Ambiente',
      readTime: '3 min lectura',
      content: [
        'Separar el metal y la chatarra ferrosa del cascote de hormigón permite revalorizar materiales reciclables.',
        'Metales como el cobre, aluminio y latón se reciben con máxima valoración. En cambio, mezclar yeso con ladrillo puede aumentar el peso y el coste del canon de vertido.',
        'Ramón y su equipo asesoran gratuitamente a particulares y albañiles para optimizar el coste de cada saco.'
      ]
    },
    {
      id: 'post-3',
      title: 'Vaciado urgente de pisos por herencias o alquileres en Madrid',
      date: '15 Julio 2026',
      excerpt: 'Consejos prácticos para vaciar un inmueble lleno de muebles viejos y electrodomésticos en menos de 24 horas.',
      category: 'Vaciado de Inmuebles',
      readTime: '5 min lectura',
      content: [
        'Desalojar un inmueble tras un arrendamiento o herencia puede ser agotador si no se dispone del furgón adecuado ni del personal para cargar peso.',
        'Servicios clave: desmontaje de armarios, carga de electrodomésticos pesados, recogida de enseres y desinfección básica.',
        'Ofrecemos atención 24/7 en todos los distritos de Madrid Capital y ciudades dormitorio.'
      ]
    }
  ];

  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const contentMarkup = (
    <div id="blog" className="py-16 bg-[#F8F9FA] dark:bg-[#161D1A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-[#1E5128]/10 text-[#1E5128] dark:text-emerald-400 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-[#FF6B00]" />
            <span>BLOG Y NOTICIAS EL CHATARRERO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#212529] dark:text-white font-header tracking-tight">
            {t.blogTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            {t.blogSubtitle}
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white dark:bg-[#1C2420] border border-slate-200 dark:border-emerald-900/60 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950 text-[#1E5128] dark:text-emerald-300 px-2.5 py-1 rounded-md font-bold">
                    <Tag className="w-3 h-3 text-[#FF6B00]" />
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-extrabold text-lg text-[#212529] dark:text-white font-header hover:text-[#FF6B00] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>

                <button
                  onClick={() => setActiveArticle(post)}
                  className="text-xs font-bold text-[#1E5128] dark:text-emerald-400 hover:text-[#FF6B00] flex items-center gap-1"
                >
                  <span>{t.btnReadMore}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-[#1C2420] border-2 border-[#16C416] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[85vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="text-xs font-extrabold text-[#FF6B00] uppercase tracking-wide">
                {activeArticle.category} • {activeArticle.date}
              </span>
              <h3 className="font-extrabold text-2xl text-[#212529] dark:text-white font-header">
                {activeArticle.title}
              </h3>
            </div>

            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeArticle.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-950/60 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-2">
              <p className="font-bold">
                ¿Necesitas asesoramiento personalizado en Madrid?
              </p>
              <p>
                Llama a Ramón directamente al <strong>+34 722 428 888</strong> para resolver cualquier duda sobre licencias, contenedores o vaciados.
              </p>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setActiveArticle(null)}
                className="bg-[#1E5128] text-white font-bold text-xs px-5 py-2.5 rounded-lg"
              >
                Cerrar Artículo
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <div className="bg-white dark:bg-[#1C2420] border-2 border-[#16C416] rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
          <button
            onClick={onCloseModal}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
          {contentMarkup}
        </div>
      </div>
    );
  }

  return contentMarkup;
};

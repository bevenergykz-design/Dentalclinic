import { motion } from 'framer-motion';
import { ShoppingBag, Zap, Globe, Smartphone, CheckCircle2, MessageCircle, ArrowRight, ShieldCheck, Palette } from 'lucide-react';
import { TEAL, BG, WHITE, NAVY, MUTED } from '../brand';
import { useTranslation } from 'react-i18next';

const features = [
    {
        icon: Palette,
        title: 'Премиальный современный дизайн',
        desc: 'Продуманная структура, продающие блоки, адаптивная типографика и медицинская эстетика.'
    },
    {
        icon: Smartphone,
        title: '100% мобильная адаптивность',
        desc: 'Идеальное отображение на iPhone, Android, планшетах и мониторах любого разрешения.'
    },
    {
        icon: Globe,
        title: 'Мультиязычность (RU / KZ / EN)',
        desc: 'Встроенное переключение языков для охвата максимальной аудитории пациентов в Казахстане.'
    },
    {
        icon: MessageCircle,
        title: 'Интеграция с WhatsApp и онлайн-запись',
        desc: 'Удобная плавающая кнопка и модальное окно бронирования с прямым переходом в мессенджер.'
    },
    {
        icon: Zap,
        title: 'Высокая скорость загрузки',
        desc: 'Разработано на современном стеке React 19 + Vite. Мгновенный отклик и плавная анимация.'
    },
    {
        icon: ShieldCheck,
        title: 'SEO-структура и статьи',
        desc: 'Готовые экспертные статьи и оптимизированная разметка для продвижения в Google и Яндекс.'
    }
];

const WebsiteForSale = () => {
    const { t } = useTranslation();
    const WA_LINK = 'https://wa.me/77079986161?text=Здравствуйте!%20Интересует%20покупка%20сайта%20стоматологии';

    return (
        <section id="sale" style={{ background: '#FFFFFF', padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(245,158,11,0.08), transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(27,107,104,0.08), transparent 70%)', pointerEvents: 'none' }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    background: 'linear-gradient(135deg, #0F2E2B 0%, #174843 100%)',
                    borderRadius: '24px',
                    padding: 'clamp(2rem, 5vw, 3.5rem)',
                    color: WHITE,
                    boxShadow: '0 20px 50px rgba(15, 46, 43, 0.25)',
                    marginBottom: '3.5rem',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
                        <div style={{ maxWidth: '680px' }}>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                                color: '#FFF', fontSize: '0.78rem', fontWeight: 900,
                                padding: '0.4rem 1.1rem', borderRadius: 999,
                                letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1.25rem',
                                boxShadow: '0 4px 15px rgba(245,158,11,0.4)'
                            }}>
                                <ShoppingBag size={14} />
                                {t("Готовое решение для бизнеса")}
                            </div>

                            <h2 style={{
                                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                                fontWeight: 900,
                                lineHeight: 1.15,
                                letterSpacing: '-0.02em',
                                marginBottom: '1rem'
                            }}>
                                {t("Этот сайт")} <span style={{ color: '#FBBF24' }}>{t("выставлен на продажу")}</span>
                            </h2>

                            <p style={{
                                fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
                                color: 'rgba(255,255,255,0.85)',
                                lineHeight: 1.6,
                                marginBottom: '1.5rem'
                            }}>
                                {t("Полностью готовый, протестированный и задеплоенный веб-сайт стоматологической клиники. Быстрая адаптация под ваш бренд (название, логотип, адрес, список врачей и прайс-лист) за 24 часа.")}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                                        background: '#25D366', color: '#FFF',
                                        fontWeight: 900, fontSize: '0.95rem',
                                        padding: '0.9rem 2rem', borderRadius: 999,
                                        textDecoration: 'none', boxShadow: '0 8px 25px rgba(37,211,102,0.4)',
                                        transition: 'transform 0.2s',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
                                >
                                    <MessageCircle size={20} />
                                    {t("Купить сайт / Узнать цену в WhatsApp")}
                                    <ArrowRight size={16} />
                                </a>

                                <a
                                    href="tel:+77079986161"
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                        color: '#FFF', fontWeight: 800, fontSize: '0.92rem',
                                        padding: '0.85rem 1.6rem', borderRadius: 999,
                                        border: '1.5px solid rgba(255,255,255,0.3)',
                                        textDecoration: 'none', transition: 'border-color 0.2s'
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#FFF'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                                >
                                    +7 (707) 998-61-61
                                </a>
                            </div>
                        </div>

                        <div style={{
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '18px',
                            padding: '1.75rem',
                            minWidth: '280px',
                            backdropFilter: 'blur(10px)'
                        }}>
                            <p style={{ fontWeight: 800, fontSize: '0.85rem', color: '#FBBF24', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                                🚀 {t("Что входит в покупку:")}
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                {[
                                    'Исходный код проекта (React 19 + Vite)',
                                    'Бесплатный деплой и хостинг',
                                    'Перенос на ваш домен (.kz / .com)',
                                    'Замена контактов, прайса и фото',
                                    'Техническая поддержка при запуске'
                                ].map((item, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)' }}>
                                        <CheckCircle2 size={16} color="#34D399" />
                                        <span>{t(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, color: NAVY, marginBottom: '0.5rem' }}>
                        {t("Преимущества готового цифрового решения")}
                    </h3>
                    <p style={{ color: MUTED, fontSize: '0.95rem', maxWidth: '560px', margin: '0 auto' }}>
                        {t("Экономьте недели разработки и сотни тысяч тенге — готовая стоматология под ключ")}
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {features.map((f, i) => {
                        const Icon = f.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07 }}
                                style={{
                                    background: BG,
                                    borderRadius: '16px',
                                    padding: '1.75rem',
                                    border: '1px solid rgba(27,107,104,0.08)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.8rem',
                                    transition: 'transform 0.2s, box-shadow 0.2s'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(27,107,104,0.08)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = '';
                                    e.currentTarget.style.boxShadow = '';
                                }}
                            >
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '12px',
                                    background: `${TEAL}15`, display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', color: TEAL
                                }}>
                                    <Icon size={22} />
                                </div>
                                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: NAVY, margin: 0 }}>
                                    {t(f.title)}
                                </h4>
                                <p style={{ fontSize: '0.88rem', color: MUTED, lineHeight: 1.5, margin: 0 }}>
                                    {t(f.desc)}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WebsiteForSale;
